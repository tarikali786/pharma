import * as XLSX from 'xlsx';

/**
 * Loads and parses the Excel file from assets
 * @returns {Promise<Array>} Array of product objects
 */
export const loadExcelData = async () => {
  try {
    // For Vite, we need to use import.meta.url to get the correct path
    // Import the file as a URL
    const excelFile = new URL('../assets/data.xlsx', import.meta.url).href;
    
    // Fetch the Excel file
    const response = await fetch(excelFile);
    if (!response.ok) {
      throw new Error('Failed to load Excel file');
    }

    // Convert response to array buffer
    const arrayBuffer = await response.arrayBuffer();
    
    // Parse Excel file
    const workbook = XLSX.read(arrayBuffer, { type: 'array' });
    
    // Get the first sheet
    const firstSheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[firstSheetName];
    
    // Convert sheet to JSON
    const jsonData = XLSX.utils.sheet_to_json(worksheet, {
      header: 1, // Use array format
      defval: '', // Default value for empty cells
    });

    // Get headers (first row)
    const headers = jsonData[0] || [];
    
    // Map headers to clean property names (case-insensitive)
    const headerMap = {
      'product key': 'productKey',
      'productkey': 'productKey',
      'brand name': 'brandName',
      'brandname': 'brandName',
      'strength': 'strength',
      'unit of strength': 'unitOfStrength',
      'unitofstrength': 'unitOfStrength',
      'pharmaceutical form': 'pharmaceuticalForm',
      'pharmaceuticalform': 'pharmaceuticalForm',
      'package type': 'packageType',
      'packagetype': 'packageType',
      'pack size': 'packSize',
      'packsize': 'packSize',
      'inn': 'inn',
      'saudi -strenght additional': 'saudiStrengthAdditional',
    };

    // Convert rows to objects
    const products = jsonData.slice(1).map((row) => {
      const product = {};
      headers.forEach((header, index) => {
        // Trim and normalize header to handle any extra spaces and case
        const trimmedHeader = (header || '').toString().trim();
        const normalizedHeader = trimmedHeader.toLowerCase();
        const cleanKey = headerMap[normalizedHeader] || normalizedHeader.replace(/\s+/g, '');
        const value = row[index];
        // Preserve the value, even if it's empty string or 0
        product[cleanKey] = value !== undefined && value !== null ? String(value).trim() : '';
      });
      return product;
    }).filter((product) => {
      // Filter out completely empty rows
      return product.productKey || product.brandName;
    });

    return products;
  } catch (error) {
    console.error('Error loading Excel data:', error);
    throw error;
  }
};

/**
 * Gets unique values from a specific field
 * @param {Array} data - Array of product objects
 * @param {string} field - Field name to get unique values from
 * @returns {Array} Array of unique values
 */
export const getUniqueValues = (data, field) => {
  if (!data || !Array.isArray(data)) return [];
  
  const values = data
    .map((item) => item[field])
    .filter((value) => value && value.toString().trim() !== '');
  
  return [...new Set(values)].sort();
};

/**
 * Transforms data for chart visualization
 * @param {Array} data - Array of product objects
 * @returns {Object} Transformed data for charts
 */
export const transformDataForCharts = (data) => {
  if (!data || !Array.isArray(data)) {
    return {
      pharmaceuticalForms: [],
      packageTypes: [],
      strengthUnits: [],
      topBrands: [],
    };
  }

  // Count pharmaceutical forms
  const formsCount = {};
  data.forEach((product) => {
    const form = product.pharmaceuticalForm || 'Unknown';
    formsCount[form] = (formsCount[form] || 0) + 1;
  });
  const pharmaceuticalForms = Object.entries(formsCount)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10); // Top 10 forms

  // Count package types
  const packageTypesCount = {};
  data.forEach((product) => {
    const type = product.packageType || 'Unknown';
    packageTypesCount[type] = (packageTypesCount[type] || 0) + 1;
  });
  const packageTypes = Object.entries(packageTypesCount)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10); // Top 10 package types

  // Count strength units
  const unitsCount = {};
  data.forEach((product) => {
    const unit = product.unitOfStrength || 'Unknown';
    if (unit) {
      unitsCount[unit] = (unitsCount[unit] || 0) + 1;
    }
  });
  const strengthUnits = Object.entries(unitsCount)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  // Count top brands
  const brandsCount = {};
  data.forEach((product) => {
    const brand = product.brandName || 'Unknown';
    brandsCount[brand] = (brandsCount[brand] || 0) + 1;
  });
  const topBrands = Object.entries(brandsCount)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10); // Top 10 brands

  return {
    pharmaceuticalForms,
    packageTypes,
    strengthUnits,
    topBrands,
  };
};

/**
 * Calculates summary statistics
 * @param {Array} data - Array of product objects
 * @returns {Object} Summary statistics
 */
export const calculateSummaryStats = (data) => {
  if (!data || !Array.isArray(data)) {
    return {
      totalProducts: 0,
      uniqueForms: 0,
      uniquePackageTypes: 0,
      uniqueINNs: 0,
    };
  }

  const uniqueForms = new Set(
    data.map((p) => p.pharmaceuticalForm).filter((f) => f)
  ).size;

  const uniquePackageTypes = new Set(
    data.map((p) => p.packageType).filter((t) => t)
  ).size;

  const uniqueINNs = new Set(
    data.map((p) => p.inn).filter((i) => i)
  ).size;

  return {
    totalProducts: data.length,
    uniqueForms,
    uniquePackageTypes,
    uniqueINNs,
  };
};

