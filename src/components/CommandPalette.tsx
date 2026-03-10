import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Database,
  UploadCloud,
  Bot,
  FileText,
  Eraser,
  Settings,
  Key,
  Plus
} from 'lucide-react';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import { chatService } from '@/lib/chat';
interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}
export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const navigate = useNavigate();
  const runCommand = React.useCallback(
    (command: () => void) => {
      onOpenChange(false);
      command();
    },
    [onOpenChange]
  );
  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList className="max-h-[300px] overflow-y-auto">
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigation">
          <CommandItem onSelect={() => runCommand(() => navigate('/'))}>
            <LayoutDashboard className="mr-2 h-4 w-4" />
            <span>Dashboard</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate('/explorer'))}>
            <Database className="mr-2 h-4 w-4" />
            <span>Data Explorer</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate('/ingestion'))}>
            <UploadCloud className="mr-2 h-4 w-4" />
            <span>Ingestion Center</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate('/ai'))}>
            <Bot className="mr-2 h-4 w-4" />
            <span>AI Assistant</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate('/reports'))}>
            <FileText className="mr-2 h-4 w-4" />
            <span>Intelligence Reports</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate('/management'))}>
            <Settings className="mr-2 h-4 w-4" />
            <span>Management Center</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem onSelect={() => runCommand(() => navigate('/ingestion'))}>
            <Plus className="mr-2 h-4 w-4" />
            <span>Upload New Dataset</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate('/management'))}>
            <Key className="mr-2 h-4 w-4" />
            <span>Generate API Key</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => {
              chatService.clearMessages();
              window.location.reload();
            })}
          >
            <Eraser className="mr-2 h-4 w-4" />
            <span>Clear Conversation History</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate('/'))}>
            <FileText className="mr-2 h-4 w-4" />
            <span>View Reports</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}