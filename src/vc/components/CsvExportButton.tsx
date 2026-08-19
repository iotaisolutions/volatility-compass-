import React from 'react';
import { toCsv, downloadCsv } from '../lib/csv';

interface CsvExportButtonProps<T extends Record<string, unknown>> {
  data: T[];
  filename: string;
  columns?: string[];
  label?: string;
  className?: string;
}

export function CsvExportButton<T extends Record<string, unknown>>({
  data,
  filename,
  columns,
  label = 'Export CSV',
  className,
}: CsvExportButtonProps<T>) {
  const handleClick = () => {
    downloadCsv(filename, toCsv(data, columns));
  };

  return (
    <button
      type="button"
      className={className}
      onClick={handleClick}
      disabled={data.length === 0}
    >
      {label}
    </button>
  );
}
