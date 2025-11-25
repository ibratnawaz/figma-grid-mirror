import { AgGridReact } from 'ag-grid-react';
import { ColDef, ValueFormatterParams, ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { useMemo } from 'react';

// Register AG Grid modules
ModuleRegistry.registerModules([AllCommunityModule]);

interface FinancialData {
  accountName: string;
  subAccount: string;
  ytdNetRealizedGL: number;
  unrealizedLoss: number;
  unrealizedGain: number;
  asOfDate: string;
  isParent?: boolean;
}

const FinancialGrid = () => {
  const rowData: FinancialData[] = [
    {
      accountName: '',
      subAccount: '',
      ytdNetRealizedGL: 0,
      unrealizedLoss: -35565,
      unrealizedGain: 512159,
      asOfDate: '',
      isParent: true,
    },
    {
      accountName: 'DOUG KAUTZMAN TR SHR - X/EIBL',
      subAccount: 'Guided Flex - 88421016',
      ytdNetRealizedGL: 0,
      unrealizedLoss: -21312,
      unrealizedGain: 290085,
      asOfDate: 'Oct 25, 2025',
    },
    {
      accountName: 'KAUTZMAN, DOUG (TRUSTINC) V/EQ',
      subAccount: 'Guided Fund - 88422008',
      ytdNetRealizedGL: 0,
      unrealizedLoss: -6099,
      unrealizedGain: 103584,
      asOfDate: 'Jun 8, 2025',
    },
    {
      accountName: 'KAUTZMAN, DOUG/ A/EQ X',
      subAccount: 'Guided Flex - 88422026',
      ytdNetRealizedGL: 0,
      unrealizedLoss: -1301,
      unrealizedGain: 59886,
      asOfDate: 'Oct 21, 2025',
    },
    {
      accountName: 'KAUTZMAN, DOUG-GS -GRO - HOUSE',
      subAccount: 'Guided Fund - 88420761',
      ytdNetRealizedGL: 0,
      unrealizedLoss: -6853,
      unrealizedGain: 58604,
      asOfDate: 'Nov 12, 2025',
    },
  ];

  const currencyFormatter = (params: ValueFormatterParams) => {
    if (params.value === null || params.value === undefined || params.value === 0) {
      return '$0';
    }
    const value = params.value;
    const absValue = Math.abs(value);
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(absValue);
    
    return value < 0 ? `-${formatted}` : `+${formatted}`;
  };

  const columnDefs: ColDef<FinancialData>[] = useMemo(() => [
    {
      headerName: 'ACCOUNT NAME/TYPE',
      field: 'accountName',
      flex: 2,
      sortable: true,
      cellRenderer: (params: any) => {
        if (params.data.isParent) {
          return '';
        }
        return (
          <div className="flex flex-col py-2">
            <div className="font-bold text-foreground">{params.data.accountName}</div>
            <div className="text-sm text-muted-foreground mt-1">{params.data.subAccount}</div>
          </div>
        );
      },
      autoHeight: true,
    },
    {
      headerName: 'YTD NET REALIZED G/L',
      field: 'ytdNetRealizedGL',
      flex: 1,
      sortable: true,
      valueFormatter: currencyFormatter,
      cellClass: 'font-semibold',
      cellStyle: (params) => {
        if (params.value === 0) return { color: 'hsl(var(--foreground))' };
        return params.value < 0
          ? { color: 'hsl(var(--destructive))', fontWeight: '600' }
          : { color: 'hsl(var(--positive))', fontWeight: '600' };
      },
    },
    {
      headerName: 'UNREALIZED LOSS',
      field: 'unrealizedLoss',
      flex: 1,
      sortable: true,
      valueFormatter: currencyFormatter,
      cellClass: 'font-semibold',
      cellStyle: (params) => {
        if (params.value === 0) return { color: 'hsl(var(--foreground))' };
        return { color: 'hsl(var(--destructive))', fontWeight: '600' };
      },
    },
    {
      headerName: 'UNREALIZED GAIN',
      field: 'unrealizedGain',
      flex: 1,
      sortable: true,
      valueFormatter: currencyFormatter,
      cellClass: 'font-semibold',
      cellStyle: (params) => {
        if (params.value === 0) return { color: 'hsl(var(--foreground))' };
        return { color: 'hsl(var(--positive))', fontWeight: '600' };
      },
    },
    {
      headerName: 'AS OF DATE',
      field: 'asOfDate',
      flex: 1,
      sortable: true,
      cellClass: 'text-foreground',
    },
  ], []);

  const defaultColDef = useMemo<ColDef>(() => ({
    resizable: true,
    sortable: true,
  }), []);

  return (
    <div className="w-full h-full">
      <div className="ag-theme-alpine" style={{ width: '100%', height: '600px' }}>
        <AgGridReact
          rowData={rowData}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          domLayout="normal"
          headerHeight={60}
          rowHeight={80}
          suppressMovableColumns={true}
          suppressCellFocus={true}
          rowClass="border-b border-border"
        />
      </div>
      <style>{`
        .ag-theme-alpine {
          --ag-background-color: hsl(var(--card));
          --ag-foreground-color: hsl(var(--foreground));
          --ag-header-background-color: hsl(var(--card));
          --ag-header-foreground-color: hsl(var(--muted-foreground));
          --ag-border-color: hsl(var(--border));
          --ag-row-hover-color: hsl(var(--muted));
          --ag-font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          --ag-font-size: 15px;
        }
        
        .ag-header-cell-text {
          font-weight: 600;
          font-size: 11px;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }
        
        .ag-cell {
          display: flex;
          align-items: center;
          line-height: 1.4;
        }
        
        .ag-row {
          border-bottom: 1px solid hsl(var(--border));
        }
        
        .ag-row-first {
          background-color: hsl(var(--background));
          font-weight: 700;
          font-size: 16px;
        }
      `}</style>
    </div>
  );
};

export default FinancialGrid;
