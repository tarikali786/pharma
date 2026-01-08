import { useState } from 'react';
import { Button, Menu, MenuItem, CircularProgress } from '@mui/material';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import * as XLSX from 'xlsx';

function ExportButton({ data, filename = 'pharma-products' }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [exporting, setExporting] = useState(false);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const exportToCSV = () => {
    if (!data || data.length === 0) return;

    setExporting(true);
    try {
      // Prepare CSV headers
      const headers = [
        'Product Key',
        'Brand Name',
        'Strength',
        'Unit of Strength',
        'Pharmaceutical Form',
        'Package Type',
        'Pack Size',
        'INN',
        'Saudi Strength Additional',
      ];

      // Prepare CSV rows
      const csvRows = [
        headers.join(','),
        ...data.map((product) => {
          return [
            product.productKey || '',
            product.brandName || '',
            product.strength || '',
            product.unitOfStrength || '',
            product.pharmaceuticalForm || '',
            product.packageType || '',
            product.packSize || '',
            product.inn || '',
            product.saudiStrengthAdditional || '',
          ]
            .map((field) => {
              // Escape commas and quotes in CSV
              const stringField = String(field);
              if (stringField.includes(',') || stringField.includes('"') || stringField.includes('\n')) {
                return `"${stringField.replace(/"/g, '""')}"`;
              }
              return stringField;
            })
            .join(',');
        }),
      ];

      // Create CSV content
      const csvContent = csvRows.join('\n');

      // Create blob and download
      const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `${filename}-${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error exporting to CSV:', error);
      alert('Error exporting to CSV. Please try again.');
    } finally {
      setExporting(false);
      handleClose();
    }
  };

  const exportToExcel = () => {
    if (!data || data.length === 0) return;

    setExporting(true);
    try {
      // Prepare data for Excel
      const excelData = data.map((product) => ({
        'Product Key': product.productKey || '',
        'Brand Name': product.brandName || '',
        Strength: product.strength || '',
        'Unit of Strength': product.unitOfStrength || '',
        'Pharmaceutical Form': product.pharmaceuticalForm || '',
        'Package Type': product.packageType || '',
        'Pack Size': product.packSize || '',
        INN: product.inn || '',
        'Saudi Strength Additional': product.saudiStrengthAdditional || '',
      }));

      // Create workbook and worksheet
      const workbook = XLSX.utils.book_new();
      const worksheet = XLSX.utils.json_to_sheet(excelData);

      // Set column widths
      const columnWidths = [
        { wch: 15 }, // Product Key
        { wch: 30 }, // Brand Name
        { wch: 15 }, // Strength
        { wch: 15 }, // Unit of Strength
        { wch: 25 }, // Pharmaceutical Form
        { wch: 30 }, // Package Type
        { wch: 15 }, // Pack Size
        { wch: 40 }, // INN
        { wch: 25 }, // Saudi Strength Additional
      ];
      worksheet['!cols'] = columnWidths;

      // Add worksheet to workbook
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Products');

      // Generate Excel file and download
      XLSX.writeFile(workbook, `${filename}-${new Date().toISOString().split('T')[0]}.xlsx`);
    } catch (error) {
      console.error('Error exporting to Excel:', error);
      alert('Error exporting to Excel. Please try again.');
    } finally {
      setExporting(false);
      handleClose();
    }
  };

  if (!data || data.length === 0) {
    return null;
  }

  return (
    <>
      <Button
        variant="outlined"
        size="small"
        startIcon={exporting ? <CircularProgress size={16} /> : <FileDownloadIcon />}
        onClick={handleClick}
        disabled={exporting}
        sx={{
          height: '36px',
          fontSize: '0.875rem',
          textTransform: 'none',
        }}
      >
        {exporting ? 'Exporting...' : 'Export'}
      </Button>
      <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
        <MenuItem onClick={exportToCSV} disabled={exporting}>
          Export as CSV
        </MenuItem>
        <MenuItem onClick={exportToExcel} disabled={exporting}>
          Export as Excel
        </MenuItem>
      </Menu>
    </>
  );
}

export default ExportButton;
