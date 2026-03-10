import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  Download,
  MoreHorizontal,
  FileJson,
  FileSpreadsheet,
  FileText,
  ArrowUpDown
} from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
const MOCK_DATA = [
  { id: "101", name: "Users_Production.json", size: "4.2 MB", status: "Synced", format: "JSON", lastModified: "2024-05-12 14:20" },
  { id: "102", name: "Global_Sales_Q2.csv", size: "128.5 MB", status: "Processed", format: "CSV", lastModified: "2024-05-11 09:45" },
  { id: "103", name: "Client_Feedback_Logs.txt", size: "85 KB", status: "Archived", format: "TXT", lastModified: "2024-05-10 16:12" },
  { id: "104", name: "Product_Catalog_Final.json", size: "1.1 MB", status: "Synced", format: "JSON", lastModified: "2024-05-09 11:30" },
  { id: "105", name: "Legacy_Archive_2023.zip", size: "2.4 GB", status: "Failed", format: "ZIP", lastModified: "2024-05-08 13:00" },
  { id: "106", name: "Marketing_Spend_v2.xlsx", size: "15.7 MB", status: "Processed", format: "XLSX", lastModified: "2024-05-07 10:15" },
];
type SortKey = 'name' | 'format' | 'lastModified';
export function DataExplorerPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [formatFilter, setFormatFilter] = useState("all");
  const [sortConfig, setSortConfig] = useState<{ key: SortKey, direction: 'asc' | 'desc' } | null>(null);
  const filteredData = useMemo(() => {
    let data = MOCK_DATA.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFormat = formatFilter === "all" || item.format.toLowerCase() === formatFilter.toLowerCase();
      return matchesSearch && matchesFormat;
    });
    if (sortConfig) {
      data.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
        if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return data;
  }, [searchTerm, formatFilter, sortConfig]);
  const requestSort = (key: SortKey) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Data Explorer</h1>
          <p className="text-muted-foreground">Search, filter, and manage your ingested datasets across all formats.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="hidden sm:flex">
            <Download className="w-4 h-4 mr-2" /> Export View
          </Button>
          <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
            Create View
          </Button>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 p-4 bg-secondary/30 rounded-xl border border-border/50">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search datasets..."
            className="pl-10 bg-background"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={formatFilter} onValueChange={setFormatFilter}>
          <SelectTrigger className="w-full sm:w-[150px] bg-background">
            <SelectValue placeholder="Format" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Formats</SelectItem>
            <SelectItem value="json">JSON</SelectItem>
            <SelectItem value="csv">CSV</SelectItem>
            <SelectItem value="xlsx">XLSX</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" className="bg-background">
          <Filter className="w-4 h-4 mr-2" /> More Filters
        </Button>
      </div>
      <div className="rounded-xl border border-border/40 bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-[300px] cursor-pointer hover:text-foreground transition-colors" onClick={() => requestSort('name')}>
                  <div className="flex items-center gap-2">
                    Name <ArrowUpDown className="h-3 w-3" />
                  </div>
                </TableHead>
                <TableHead className="cursor-pointer hover:text-foreground transition-colors" onClick={() => requestSort('format')}>
                  <div className="flex items-center gap-2">
                    Format <ArrowUpDown className="h-3 w-3" />
                  </div>
                </TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="cursor-pointer hover:text-foreground transition-colors" onClick={() => requestSort('lastModified')}>
                  <div className="flex items-center gap-2">
                    Last Modified <ArrowUpDown className="h-3 w-3" />
                  </div>
                </TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.length > 0 ? (
                filteredData.map((item) => (
                  <TableRow key={item.id} className="hover:bg-muted/30 transition-colors">
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded bg-secondary/50">
                          {item.format === 'JSON' ? <FileJson className="w-4 h-4 text-orange-500" /> :
                           item.format === 'CSV' ? <FileSpreadsheet className="w-4 h-4 text-emerald-500" /> :
                           <FileText className="w-4 h-4 text-blue-500" />}
                        </div>
                        {item.name}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="font-normal">{item.format}</Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{item.size}</TableCell>
                    <TableCell>
                      <Badge className={
                        item.status === 'Synced' ? 'bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 border-emerald-500/20' :
                        item.status === 'Failed' ? 'bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 border-rose-500/20' :
                        'bg-indigo-500/10 text-indigo-500 hover:bg-indigo-500/20 border-indigo-500/20'
                      }>
                        {item.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">{item.lastModified}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem>Query with AI</DropdownMenuItem>
                          <DropdownMenuItem className="text-rose-500">Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-48 text-center text-muted-foreground">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Search className="h-8 w-8 opacity-20" />
                      <p>No results found for "{searchTerm}"</p>
                      <Button variant="link" size="sm" onClick={() => {setSearchTerm(""); setFormatFilter("all");}}>
                        Clear Filters
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          Showing {filteredData.length} of {MOCK_DATA.length} datasets
        </p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled>Previous</Button>
          <Button variant="outline" size="sm" disabled={filteredData.length === MOCK_DATA.length}>Next</Button>
        </div>
      </div>
    </div>
  );
}