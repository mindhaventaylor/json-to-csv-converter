'use client';

import { useState } from 'react';
import { useTheme } from 'next-themes';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  X, 
  Sun, 
  Moon, 
  FileJson, 
  Database, 
  Code, 
  FileSpreadsheet,
  Settings,
  CheckCircle
} from 'lucide-react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const menuCategories = [
    {
      title: 'From CSV/Excel',
      icon: FileSpreadsheet,
      items: [
        'CSV to JSON',
        'CSV to SQL',
        'CSV to XML',
        'CSV to HTML',
        'CSV to Markdown',
        'Excel to JSON',
        'Excel to CSV'
      ]
    },
    {
      title: 'To CSV/Excel',
      icon: Database,
      items: [
        'JSON to CSV',
        'SQL to CSV',
        'XML to CSV',
        'HTML Table to CSV',
        'TSV to CSV',
        'Fixed Width to CSV'
      ]
    },
    {
      title: 'Data Tools',
      icon: Settings,
      items: [
        'CSV Validator',
        'CSV Sorter',
        'CSV Filter',
        'CSV Merger',
        'CSV Splitter',
        'Column Selector'
      ]
    }
  ];

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div 
            className="flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <div className="gradient-primary p-2 rounded-lg">
              <FileJson className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold font-[family-name:var(--font-poppins)] gradient-text">
              ConvertCSV
            </h1>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a 
              href="#" 
              className="text-foreground/80 hover:text-primary transition-colors font-medium"
            >
              Home
            </a>
            
            {/* Tools Dropdown */}
            <div className="relative group">
              <button className="text-foreground/80 hover:text-primary transition-colors font-medium flex items-center gap-2">
                Tools
                <Code className="w-4 h-4" />
              </button>
              <div className="absolute left-0 mt-2 w-screen max-w-5xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="card p-6 grid grid-cols-3 gap-6"
                >
                  {menuCategories.map((category, idx) => (
                    <div key={idx}>
                      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-border">
                        <category.icon className="w-5 h-5 text-primary" />
                        <h3 className="font-semibold text-lg font-[family-name:var(--font-poppins)]">
                          {category.title}
                        </h3>
                      </div>
                      <ul className="space-y-2">
                        {category.items.map((item, itemIdx) => (
                          <li key={itemIdx}>
                            <a
                              href="#"
                              className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 py-1 group/item"
                            >
                              <CheckCircle className="w-3 h-3 opacity-0 group-hover/item:opacity-100 transition-opacity" />
                              {item}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
            
            <a 
              href="#" 
              className="text-foreground/80 hover:text-primary transition-colors font-medium"
            >
              About
            </a>

            {/* Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg bg-muted hover:bg-muted-foreground/20 transition-colors"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-primary" />
              ) : (
                <Moon className="w-5 h-5 text-primary" />
              )}
            </motion.button>
          </nav>

          {/* Mobile Menu Controls */}
          <div className="flex items-center gap-3 md:hidden">
            {/* Mobile Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg bg-muted hover:bg-muted-foreground/20 transition-colors"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-primary" />
              ) : (
                <Moon className="w-5 h-5 text-primary" />
              )}
            </motion.button>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              {menuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden pb-4 space-y-4 overflow-hidden"
            >
              <a
                href="#"
                className="block py-2 text-foreground/80 hover:text-primary transition-colors font-medium"
              >
                Home
              </a>
              {menuCategories.map((category, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center gap-2">
                    <category.icon className="w-4 h-4 text-primary" />
                    <h3 className="font-semibold text-primary font-[family-name:var(--font-poppins)]">
                      {category.title}
                    </h3>
                  </div>
                  <ul className="pl-6 space-y-1">
                    {category.items.map((item, itemIdx) => (
                      <li key={itemIdx}>
                        <a
                          href="#"
                          className="block py-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <a
                href="#"
                className="block py-2 text-foreground/80 hover:text-primary transition-colors font-medium"
              >
                About
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
