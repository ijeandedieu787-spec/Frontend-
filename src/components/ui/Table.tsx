import { HTMLAttributes, forwardRef } from 'react';

export interface TableProps extends HTMLAttributes<HTMLTableElement> {}

export interface TableHeaderProps extends HTMLAttributes<HTMLTableSectionElement> {}
export interface TableBodyProps extends HTMLAttributes<HTMLTableSectionElement> {}
export interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {}
export interface TableCellProps extends HTMLAttributes<HTMLTableCellElement> {}
export interface TableHeadProps extends HTMLAttributes<HTMLTableHeaderCellElement> {}

const Table = forwardRef<HTMLTableElement, TableProps>(
  ({ className = '', ...props }, ref) => (
    <div className="w-full overflow-auto">
      <table
        ref={ref}
        className={`w-full border-collapse bg-white text-sm ${className}`}
        {...props}
      />
    </div>
  )
);
Table.displayName = 'Table';

const TableHeader = forwardRef<HTMLTableSectionElement, TableHeaderProps>(
  ({ className = '', ...props }, ref) => (
    <thead
      ref={ref}
      className={`bg-gray-50 border-b border-gray-200 ${className}`}
      {...props}
    />
  )
);
TableHeader.displayName = 'TableHeader';

const TableBody = forwardRef<HTMLTableSectionElement, TableBodyProps>(
  ({ className = '', ...props }, ref) => (
    <tbody
      ref={ref}
      className={`divide-y divide-gray-200 ${className}`}
      {...props}
    />
  )
);
TableBody.displayName = 'TableBody';

const TableRow = forwardRef<HTMLTableRowElement, TableRowProps>(
  ({ className = '', ...props }, ref) => (
    <tr
      ref={ref}
      className={`hover:bg-gray-50 transition-colors duration-150 ${className}`}
      {...props}
    />
  )
);
TableRow.displayName = 'TableRow';

const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(
  ({ className = '', ...props }, ref) => (
    <td
      ref={ref}
      className={`px-4 py-3 text-gray-900 align-middle ${className}`}
      {...props}
    />
  )
);
TableCell.displayName = 'TableCell';

const TableHead = forwardRef<HTMLTableHeaderCellElement, TableHeadProps>(
  ({ className = '', ...props }, ref) => (
    <th
      ref={ref}
      className={`px-4 py-3 text-left font-medium text-gray-700 ${className}`}
      {...props}
    />
  )
);
TableHead.displayName = 'TableHead';

export { Table, TableHeader, TableBody, TableRow, TableCell, TableHead };
