'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  Upload, 
  Link as LinkIcon, 
  RefreshCw, 
  Download, 
  Copy, 
  CheckCircle,
  AlertCircle,
  FileJson,
  Table,
  Settings,
  Loader2
} from 'lucide-react';
import { ConversionOptions } from '@/lib/converter';
import { StatsCard } from './DataVisualization';

type InputMethod = 'text' | 'file' | 'url';

const inputMethods = [
  { id: 'text' as InputMethod, label: 'Enter Data', icon: FileText },
  { id: 'file' as InputMethod, label: 'Choose File', icon: Upload },
  { id: 'url' as InputMethod, label: 'Enter URL', icon: LinkIcon },
];

export default function ConverterForm() {
  const [inputMethod, setInputMethod] = useState<InputMethod>('text');
  const [jsonInput, setJsonInput] = useState('');
  const [url, setUrl] = useState('');
  const [csvOutput, setCsvOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filename, setFilename] = useState('');
  const [stats, setStats] = useState({ rows: 0, columns: 0 });
  const [copied, setCopied] = useState(false);

  // Conversion options
  const [fieldSeparator, setFieldSeparator] = useState('comma');
  const [customSeparator, setCustomSeparator] = useState('');
  const [includeHeader, setIncludeHeader] = useState(true);
  const [suppressLineBreaks, setSuppressLineBreaks] = useState(false);
  const [forceQuotes, setForceQuotes] = useState(false);
  const [preventArrayUpgrade, setPreventArrayUpgrade] = useState(false);
  const [pivotData, setPivotData] = useState(false);
  const [dateFormat, setDateFormat] = useState('');
  const [encoding, setEncoding] = useState('UTF-8');
  const [endOfLine, setEndOfLine] = useState('LF');
  const [arrayPath, setArrayPath] = useState('');

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setJsonInput(data.content);
      } else {
        setError(data.error);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to upload file');
    } finally {
      setLoading(false);
    }
  };

  const handleFetchUrl = async () => {
    if (!url) {
      setError('Please enter a URL');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/fetch-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });

      const data = await response.json();

      if (data.success) {
        setJsonInput(data.content);
      } else {
        setError(data.error);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch URL');
    } finally {
      setLoading(false);
    }
  };

  const handleConvert = async () => {
    if (!jsonInput) {
      setError('Please provide JSON input');
      return;
    }

    setLoading(true);
    setError('');
    setCsvOutput('');

    const options: ConversionOptions = {
      fieldSeparator,
      customSeparator,
      includeHeader,
      suppressLineBreaks,
      forceQuotes,
      preventArrayUpgrade,
      pivotData,
      dateFormat: dateFormat || undefined,
      encoding,
      endOfLine,
      arrayPath: arrayPath || undefined
    };

    try {
      const response = await fetch('/api/convert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jsonData: jsonInput, options })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        setCsvOutput(data.csv);
        setFilename(data.filename);
        setStats({ rows: data.rowCount || 0, columns: data.columnCount || 0 });
        setError('');
      } else {
        setError(data.error || 'Conversion failed');
      }
    } catch (err: any) {
      setError(err.message || 'Conversion failed');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!filename) return;
    window.location.href = `/api/download?filename=${filename}`;
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(csvOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-poppins)] gradient-text">
          JSON to CSV Converter
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Transform your JSON data into CSV format with advanced options and professional-grade processing
        </p>
      </motion.div>

      {/* Input Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card p-6 space-y-6"
      >
        <div className="flex items-center gap-3">
          <div className="gradient-primary p-2 rounded-lg">
            <FileJson className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl font-semibold font-[family-name:var(--font-poppins)]">
            Step 1: Select Input Method
          </h2>
        </div>
        
        {/* Input Method Tabs */}
        <div className="flex gap-2 border-b border-border">
          {inputMethods.map((method) => (
            <motion.button
              key={method.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setInputMethod(method.id)}
              className={`flex items-center gap-2 px-6 py-3 font-medium border-b-2 transition-all ${
                inputMethod === method.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <method.icon className="w-4 h-4" />
              {method.label}
            </motion.button>
          ))}
        </div>

        {/* Input Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={inputMethod}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
          >
            {inputMethod === 'text' && (
              <div>
                <label className="block text-sm font-medium mb-2">
                  Paste your JSON data:
                </label>
                <textarea
                  value={jsonInput}
                  onChange={(e) => setJsonInput(e.target.value)}
                  className="textarea h-64"
                  placeholder='[{"name":"John","age":30},{"name":"Jane","age":25}]'
                />
              </div>
            )}

            {inputMethod === 'file' && (
              <div>
                <label className="block text-sm font-medium mb-2">
                  Select JSON file:
                </label>
                <div className="relative">
                  <input
                    type="file"
                    accept=".json,.txt"
                    onChange={handleFileUpload}
                    className="block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:btn-primary file:cursor-pointer cursor-pointer"
                  />
                </div>
                {jsonInput && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-4"
                  >
                    <p className="text-sm text-success flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4" />
                      File loaded successfully. Preview:
                    </p>
                    <textarea
                      value={jsonInput}
                      onChange={(e) => setJsonInput(e.target.value)}
                      className="textarea h-64"
                    />
                  </motion.div>
                )}
              </div>
            )}

            {inputMethod === 'url' && (
              <div>
                <label className="block text-sm font-medium mb-2">
                  Enter JSON URL:
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="input flex-1"
                    placeholder="https://api.example.com/data.json"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleFetchUrl}
                    disabled={loading}
                    className="btn-primary flex items-center gap-2"
                  >
                    {loading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <LinkIcon className="w-4 h-4" />
                    )}
                    Fetch
                  </motion.button>
                </div>
                {jsonInput && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-4"
                  >
                    <p className="text-sm text-success flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4" />
                      Data fetched successfully. Preview:
                    </p>
                    <textarea
                      value={jsonInput}
                      onChange={(e) => setJsonInput(e.target.value)}
                      className="textarea h-64"
                    />
                  </motion.div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Conversion Options */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card p-6 space-y-6"
      >
        <div className="flex items-center gap-3">
          <div className="gradient-primary p-2 rounded-lg">
            <Settings className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl font-semibold font-[family-name:var(--font-poppins)]">
            Step 2: Configure Output Options
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Field Separator */}
          <div>
            <label className="block text-sm font-medium mb-3">
              Field Separator
            </label>
            <div className="space-y-2">
              {['comma', 'semicolon', 'colon', 'bar', 'tab'].map((sep) => (
                <label key={sep} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="separator"
                    value={sep}
                    checked={fieldSeparator === sep}
                    onChange={(e) => setFieldSeparator(e.target.value)}
                    className="w-4 h-4 text-primary"
                  />
                  <span className="text-sm group-hover:text-primary transition-colors capitalize">
                    {sep}
                  </span>
                </label>
              ))}
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="radio"
                  name="separator"
                  value="custom"
                  checked={fieldSeparator === 'custom'}
                  onChange={(e) => setFieldSeparator(e.target.value)}
                  className="w-4 h-4 text-primary"
                />
                <span className="text-sm group-hover:text-primary transition-colors">Custom:</span>
                <input
                  type="text"
                  value={customSeparator}
                  onChange={(e) => setCustomSeparator(e.target.value)}
                  disabled={fieldSeparator !== 'custom'}
                  className="w-20 px-2 py-1 border border-border rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="|"
                />
              </label>
            </div>
          </div>

          {/* Output Options */}
          <div>
            <label className="block text-sm font-medium mb-3">
              Output Options
            </label>
            <div className="space-y-2">
              {[
                { checked: includeHeader, setter: setIncludeHeader, label: 'Include header row' },
                { checked: suppressLineBreaks, setter: setSuppressLineBreaks, label: 'Suppress line breaks in fields' },
                { checked: forceQuotes, setter: setForceQuotes, label: 'Force quotes around values' },
                { checked: preventArrayUpgrade, setter: setPreventArrayUpgrade, label: 'Prevent array upgrade' },
                { checked: pivotData, setter: setPivotData, label: 'Pivot data' }
              ].map((option, idx) => (
                <label key={idx} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={option.checked}
                    onChange={(e) => option.setter(e.target.checked)}
                    className="w-4 h-4 text-primary rounded"
                  />
                  <span className="text-sm group-hover:text-primary transition-colors">
                    {option.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Advanced Options */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Date Format (Moment.js syntax)
            </label>
            <input
              type="text"
              value={dateFormat}
              onChange={(e) => setDateFormat(e.target.value)}
              className="input"
              placeholder="YYYY-MM-DD"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Custom Array Path
            </label>
            <input
              type="text"
              value={arrayPath}
              onChange={(e) => setArrayPath(e.target.value)}
              className="input"
              placeholder="data.items"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              File Encoding
            </label>
            <select
              value={encoding}
              onChange={(e) => setEncoding(e.target.value)}
              className="input"
            >
              <option>UTF-8</option>
              <option>UTF-16</option>
              <option>ISO-8859-1</option>
              <option>Windows-1252</option>
              <option>ASCII</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              End of Line
            </label>
            <select
              value={endOfLine}
              onChange={(e) => setEndOfLine(e.target.value)}
              className="input"
            >
              <option value="LF">LF (Unix)</option>
              <option value="CRLF">CRLF (Windows)</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Convert Button */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleConvert}
          disabled={loading || !jsonInput}
          className="btn-primary flex items-center gap-3 text-lg mx-auto"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Converting...
            </>
          ) : (
            <>
              <RefreshCw className="w-5 h-5" />
              Convert to CSV
            </>
          )}
        </motion.button>
      </motion.div>

      {/* Error Display */}
      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="card border-error bg-error/5 p-4"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-error flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-error">Error</p>
                <p className="text-sm text-error/80 mt-1">{error}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results Section */}
      <AnimatePresence>
        {csvOutput && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="space-y-6"
          >
            {/* Stats Cards */}
            <div className="grid md:grid-cols-2 gap-6">
              <StatsCard
                label="Total Rows"
                value={stats.rows}
                icon={<Table className="w-6 h-6 text-white" />}
              />
              <StatsCard
                label="Total Columns"
                value={stats.columns}
                icon={<FileText className="w-6 h-6 text-white" />}
              />
            </div>

            {/* CSV Output */}
            <div className="card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="gradient-primary p-2 rounded-lg">
                    <Table className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-semibold font-[family-name:var(--font-poppins)]">
                    Step 3: Results
                  </h2>
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex items-center gap-2 text-success"
                >
                  <CheckCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">Conversion Complete</span>
                </motion.div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  CSV Output:
                </label>
                <textarea
                  value={csvOutput}
                  readOnly
                  className="textarea h-64 bg-muted"
                />
              </div>

              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCopy}
                  className="btn-secondary flex items-center gap-2"
                >
                  {copied ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy to Clipboard
                    </>
                  )}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleDownload}
                  className="btn-primary flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download CSV
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
