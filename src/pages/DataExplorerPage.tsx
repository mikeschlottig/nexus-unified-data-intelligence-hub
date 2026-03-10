import React, { useState, useMemo } from 'react';
import { Search, Filter, Download, MoreHorizontal, FileJson, FileSpreadsheet, FileText, ArrowUpDown, Trash2 } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNexusStore, Dataset } from "@/lib/store";
import { toast } from "sonner";
type SortKey = 'name' | 'format' | 'lastModified';
export function DataExplorerPage() {
  const datasets = useNexusStore(s => s.datasets);
  const removeDataset = useNexusStore(s => s.removeDataset);
  const [searchTerm, setSearchTerm] = useState("");
  const [formatFilter, setFormatFilter] = useState("all");
  const [sortConfig, setSortConfig] = useState<{ key: SortKey, direction: 'asc' | 'desc' } | null>(null);
  const filteredData = useMemo(() => {
    let data = [...datasets].filter(item => {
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
  }, [datasets, searchTerm, formatFilter, sortConfig]);
  const handleDelete = (id: string, name: string) => {
    removeDataset(id);
    toast.error(`Dataset Removed: ${name}`, {
      description: "The dataset has been permanently deleted from Nexus Intel."
    });
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Data Explorer</h1>
          <p className="text-muted-foreground">Search and manage your ingested datasets from the global store.</p>
        </div>
        <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">Create View</Button>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 p-4 bg-secondary/30 rounded-xl border border-border/50">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search datasets..." className="pl-10 bg-background" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
        <Select value={formatFilter} onValueChange={setFormatFilter}>
          <SelectTrigger className="w-full sm:w-[150px] bg-background"><SelectValue placeholder="Format" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Formats</SelectItem>
            <SelectItem value="JSON">JSON</SelectItem>
            <SelectItem value="CSV">CSV</SelectItem>
            <SelectItem value="XLSX">XLSX</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="rounded-xl border border-border/40 bg-card overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead onClick={() => setSortConfig({ key: 'name', direction: sortConfig?.direction === 'asc' ? 'desc' : 'asc' })} className="cursor-pointer">Name</TableHead>
              <TableHead>Format</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Modified</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.map((item) => (
              <TableRow key={item.id} className="hover:bg-muted/30">
                <TableCell className="font-medium">
                  <div className="flex items-center gap-3">
                    {item.format === 'JSON' ? <FileJson className="w-4 h-4 text-orange-500" /> : <FileText className="w-4 h-4 text-indigo-500" />}
                    {item.name}
                  </div>
                </TableCell>
                <TableCell><Badge variant="secondary">{item.format}</Badge></TableCell>
                <TableCell className="text-muted-foreground">{item.size}</TableCell>
                <TableCell><Badge className="bg-emerald-500/10 text-emerald-500">{item.status}</Badge></TableCell>
                <TableCell className="text-muted-foreground text-sm">{item.lastModified}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Query with AI</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDelete(item.id, item.name)} className="text-rose-500"><Trash2 className="w-4 h-4 mr-2" /> Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}