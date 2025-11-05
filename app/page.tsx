'use client';

import { motion } from 'framer-motion';
import { FileJson, Zap, Shield, Globe, CheckCircle, Code } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ConverterForm from '@/components/ConverterForm';

const features = [
  {
    icon: FileJson,
    title: 'Multiple JSON Formats',
    description: 'Support for arrays, objects, JSONLines, and custom array paths with dot notation'
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized conversion engine processes large datasets in milliseconds'
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    description: 'All conversions are performed locally with automatic file deletion after download'
  },
  {
    icon: Globe,
    title: 'Multiple Input Methods',
    description: 'Direct text input, file upload, or URL fetching - choose what works best for you'
  }
];

const jsonFormats = [
  {
    title: 'Array of Objects',
    code: '[{"name":"John","age":30}, {"name":"Jane","age":25}]',
    description: 'Most common format, perfect for tabular data'
  },
  {
    title: 'Single Object',
    code: '{"name":"John", "age":30, "city":"NYC"}',
    description: 'Name/value pairs converted to CSV rows'
  },
  {
    title: 'Nested Array Path',
    code: '{"data": {"users": [{"name":"John"}]}}',
    description: 'Use dot notation: data.users'
  }
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          {/* Gradient Background */}
          <div className="absolute inset-0 gradient-primary opacity-10"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(99,102,241,0.1),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(168,85,247,0.1),transparent_50%)]"></div>
          
          <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-32">
            <div className="text-center space-y-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="inline-block gradient-primary p-4 rounded-2xl mb-6"
              >
                <FileJson className="w-16 h-16 text-white" />
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-5xl md:text-7xl font-bold font-[family-name:var(--font-poppins)] gradient-text"
              >
                Professional JSON to CSV Converter
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
              >
                Transform your JSON data into CSV format with advanced options and professional-grade processing. 
                Fast, reliable, and secure conversion with support for all JSON structures.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap gap-4 justify-center items-center text-sm text-muted-foreground"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>No registration required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>100% secure</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Unlimited conversions</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Converter Section */}
        <section className="py-12">
          <ConverterForm />
        </section>

        {/* Features Section */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center space-y-4 mb-16"
            >
              <h2 className="text-4xl font-bold font-[family-name:var(--font-poppins)] gradient-text">
                Powerful Features
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Everything you need for professional data conversion
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="card p-6 text-center space-y-4"
                >
                  <div className="gradient-primary p-3 rounded-lg inline-block">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold font-[family-name:var(--font-poppins)]">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* JSON Formats Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center space-y-4 mb-16"
            >
              <h2 className="text-4xl font-bold font-[family-name:var(--font-poppins)] gradient-text">
                Supported JSON Formats
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Handle any JSON structure with ease
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {jsonFormats.map((format, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="card p-6 space-y-4"
                >
                  <div className="flex items-center gap-2">
                    <Code className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-semibold font-[family-name:var(--font-poppins)]">
                      {format.title}
                    </h3>
                  </div>
                  <pre className="bg-muted p-4 rounded-lg text-xs overflow-x-auto font-mono">
                    {format.code}
                  </pre>
                  <p className="text-sm text-muted-foreground">
                    {format.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center space-y-4 mb-16"
            >
              <h2 className="text-4xl font-bold font-[family-name:var(--font-poppins)] gradient-text">
                How It Works
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Three simple steps to convert your data
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: '01',
                  title: 'Input Your Data',
                  description: 'Paste JSON, upload a file, or provide a URL to fetch data from'
                },
                {
                  step: '02',
                  title: 'Configure Options',
                  description: 'Choose separators, encoding, date formats, and other advanced settings'
                },
                {
                  step: '03',
                  title: 'Download CSV',
                  description: 'Convert instantly and download your CSV file or copy to clipboard'
                }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="card p-8 space-y-4 text-center"
                >
                  <div className="gradient-text text-6xl font-bold font-[family-name:var(--font-poppins)] opacity-50">
                    {item.step}
                  </div>
                  <h3 className="text-2xl font-semibold font-[family-name:var(--font-poppins)]">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Features Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="card p-8 md:p-12 space-y-8">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl font-bold font-[family-name:var(--font-poppins)] text-center"
              >
                Advanced Conversion Options
              </motion.h2>

              <div className="grid md:grid-cols-2 gap-8">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="space-y-4"
                >
                  <h3 className="text-xl font-semibold font-[family-name:var(--font-poppins)] flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-success" />
                    Output Customization
                  </h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 text-success flex-shrink-0" />
                      <span>Flexible field separators: comma, semicolon, colon, bar, tab, or custom</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 text-success flex-shrink-0" />
                      <span>Header row control: include or exclude column names</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 text-success flex-shrink-0" />
                      <span>Line break suppression for cleaner output</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 text-success flex-shrink-0" />
                      <span>Force quotes around all values for maximum compatibility</span>
                    </li>
                  </ul>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="space-y-4"
                >
                  <h3 className="text-xl font-semibold font-[family-name:var(--font-poppins)] flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-success" />
                    Advanced Features
                  </h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 text-success flex-shrink-0" />
                      <span>Pivot data to transpose rows and columns</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 text-success flex-shrink-0" />
                      <span>Date formatting using Moment.js syntax</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 text-success flex-shrink-0" />
                      <span>Multiple file encoding options (UTF-8, UTF-16, ISO-8859-1, etc.)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 text-success flex-shrink-0" />
                      <span>Windows (CRLF) or Unix (LF) line endings</span>
                    </li>
                  </ul>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Privacy Section */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-4xl mx-auto px-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card p-8 md:p-12 text-center space-y-6"
            >
              <div className="gradient-primary p-4 rounded-2xl inline-block">
                <Shield className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-3xl font-bold font-[family-name:var(--font-poppins)]">
                Privacy & Security
              </h2>
              <p className="text-lg text-muted-foreground">
                All conversions are performed using secure backend functionality with temporary storage. 
                Files are automatically deleted after download. No data is permanently stored or shared. 
                Your privacy and data security are our top priorities.
              </p>
              <div className="flex flex-wrap gap-6 justify-center pt-4">
                <div className="flex items-center gap-2 text-success">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">No Data Storage</span>
                </div>
                <div className="flex items-center gap-2 text-success">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">Auto File Deletion</span>
                </div>
                <div className="flex items-center gap-2 text-success">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">Secure Processing</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
