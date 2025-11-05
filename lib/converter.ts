import Papa from 'papaparse';
import moment from 'moment';

export interface ConversionOptions {
  fieldSeparator: string;
  includeHeader: boolean;
  suppressLineBreaks: boolean;
  forceQuotes: boolean;
  preventArrayUpgrade: boolean;
  pivotData: boolean;
  dateFormat?: string;
  encoding: string;
  endOfLine: string;
  customSeparator?: string;
  arrayPath?: string;
}

export interface ConversionResult {
  success: boolean;
  csv?: string;
  error?: string;
  rowCount?: number;
  columnCount?: number;
}

export class JSONToCSVConverter {
  private options: ConversionOptions;

  constructor(options: ConversionOptions) {
    this.options = options;
  }

  /**
   * Convert JSON to CSV with specified options
   */
  convert(jsonInput: string): ConversionResult {
    try {
      // Parse JSON input
      let data = JSON.parse(jsonInput);
      
      // Handle different JSON formats
      data = this.normalizeJSONFormat(data);

      if (!Array.isArray(data)) {
        return {
          success: false,
          error: 'JSON must be an array of objects or contain an array property'
        };
      }

      if (data.length === 0) {
        return {
          success: false,
          error: 'JSON array is empty'
        };
      }

      // Apply date formatting if specified
      if (this.options.dateFormat) {
        data = this.formatDates(data);
      }

      // Pivot data if requested
      if (this.options.pivotData) {
        data = this.pivotData(data);
      }

      // Flatten nested objects
      data = data.map((row: any) => this.flattenObject(row));

      // Suppress line breaks in fields if requested
      if (this.options.suppressLineBreaks) {
        data = this.removeLineBreaks(data);
      }

      // Get field separator
      const delimiter = this.options.fieldSeparator === 'custom' 
        ? this.options.customSeparator || ',' 
        : this.getDelimiter(this.options.fieldSeparator);

      // Convert to CSV using PapaParse
      const csv = Papa.unparse(data, {
        delimiter: delimiter,
        header: this.options.includeHeader,
        quotes: this.options.forceQuotes,
        quoteChar: '"',
        escapeChar: '"',
        newline: this.options.endOfLine === 'CRLF' ? '\r\n' : '\n',
        skipEmptyLines: false
      });

      const lines = csv.split('\n').filter(line => line.trim());
      const columnCount = lines[0] ? lines[0].split(delimiter).length : 0;

      return {
        success: true,
        csv,
        rowCount: this.options.includeHeader ? lines.length - 1 : lines.length,
        columnCount
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to convert JSON to CSV'
      };
    }
  }

  /**
   * Normalize different JSON formats to array of objects
   */
  private normalizeJSONFormat(data: any): any[] {
    // Already an array of objects
    if (Array.isArray(data)) {
      return data;
    }

    // Single object with name/value pairs - convert to single-item array
    if (typeof data === 'object' && data !== null && !Array.isArray(data)) {
      // Check if it has an array property (custom array path)
      if (this.options.arrayPath) {
        const pathParts = this.options.arrayPath.split('.');
        let result = data;
        for (const part of pathParts) {
          result = result[part];
          if (!result) break;
        }
        if (Array.isArray(result)) {
          return result;
        }
      }

      // Find first array property
      for (const key in data) {
        if (Array.isArray(data[key])) {
          return data[key];
        }
      }

      // Convert single object to array with one item
      return [data];
    }

    return [];
  }

  /**
   * Flatten nested objects to dot notation
   */
  private flattenObject(obj: any, prefix = ''): any {
    const flattened: any = {};

    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        const value = obj[key];
        const newKey = prefix ? `${prefix}.${key}` : key;

        if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
          Object.assign(flattened, this.flattenObject(value, newKey));
        } else if (Array.isArray(value) && !this.options.preventArrayUpgrade) {
          flattened[newKey] = JSON.stringify(value);
        } else {
          flattened[newKey] = value;
        }
      }
    }

    return flattened;
  }

  /**
   * Format dates in the data according to specified format
   */
  private formatDates(data: any[]): any[] {
    return data.map((row: any) => {
      const newRow: any = {};
      for (const key in row) {
        const value = row[key];
        if (this.isDateString(value)) {
          newRow[key] = moment(value).format(this.options.dateFormat);
        } else {
          newRow[key] = value;
        }
      }
      return newRow;
    });
  }

  /**
   * Check if a string is a date
   */
  private isDateString(value: any): boolean {
    if (typeof value !== 'string') return false;
    const date = new Date(value);
    return date instanceof Date && !isNaN(date.getTime());
  }

  /**
   * Remove line breaks from all fields
   */
  private removeLineBreaks(data: any[]): any[] {
    return data.map((row: any) => {
      const newRow: any = {};
      for (const key in row) {
        const value = row[key];
        if (typeof value === 'string') {
          newRow[key] = value.replace(/[\r\n]+/g, ' ');
        } else {
          newRow[key] = value;
        }
      }
      return newRow;
    });
  }

  /**
   * Pivot data (transpose rows and columns)
   */
  private pivotData(data: any[]): any[] {
    if (data.length === 0) return data;

    const keys = Object.keys(data[0]);
    const pivoted: any[] = [];

    keys.forEach((key: string) => {
      const row: any = { Field: key };
      data.forEach((item: any, index: number) => {
        row[`Value${index + 1}`] = item[key];
      });
      pivoted.push(row);
    });

    return pivoted;
  }

  /**
   * Get delimiter character from separator name
   */
  private getDelimiter(separator: string): string {
    const delimiters: { [key: string]: string } = {
      'comma': ',',
      'semicolon': ';',
      'colon': ':',
      'bar': '|',
      'tab': '\t'
    };
    return delimiters[separator] || ',';
  }
}
