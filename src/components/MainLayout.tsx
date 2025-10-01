import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Search, 
  Bell, 
  Settings, 
  LogOut, 
  ChevronRight,
  ChevronDown,
  FolderOpen,
  Folder,
  FileText,
  Users,
  Shield,
  Activity,
  Filter,
  SortAsc,
  MoreVertical,
  Eye,
  Download,
  Share,
  Edit,
  Clock,
  User,
  Tag,
  Building,
  Grid3X3,
  List,
  Plus,
  Trash2,
  EyeOff,
  Lock,
  Globe,
  FileSpreadsheet,
  Presentation,
  File,
  Code,
  Database,
  Upload,
  Menu
} from "lucide-react";
import { UserRole } from "./LoginScreen";
import logo from "@/assets/logo.png";

interface MainLayoutProps {
  userRole: UserRole;
  onLogout: () => void;
}

interface Document {
  id: string;
  name: string;
  type: string;
  size: string;
  lastModified: string;
  owner: string;
  ownerAvatar?: string;
  collaborators?: Array<{
    name: string;
    avatar: string;
  }>;
  department: string;
  status: "pending" | "approved" | "revision";
  tags: string[];
  visibility: "public" | "confidential";
  folderId?: string;
}

interface Folder {
  id: string;
  name: string;
  parentId?: string;
  children?: Folder[];
  documents?: Document[];
}

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "success" | "error";
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

const mockDocuments: Document[] = [
  // Finance Documents
  {
    id: "1",
    name: "Q3 Financial Report.pdf",
    type: "PDF",
    size: "2.4 MB",
    lastModified: "2 hours ago",
    owner: "Sarah Johnson",
    ownerAvatar: "SJ",
    collaborators: [
      { name: "Mike Chen", avatar: "MC" },
      { name: "Emma Wilson", avatar: "EW" },
      { name: "John Smith", avatar: "JS" },
      { name: "Lisa Martinez", avatar: "LM" }
    ],
    department: "Finance",
    status: "approved",
    tags: ["Finance", "Q3", "Report"],
    visibility: "confidential",
    folderId: "finance-reports"
  },
  {
    id: "2",
    name: "Budget Analysis 2024.xlsx",
    type: "Excel",
    size: "1.2 MB",
    lastModified: "1 day ago",
    owner: "Mike Chen",
    ownerAvatar: "MC",
    department: "Finance",
    status: "approved",
    tags: ["Finance", "Budget", "Analysis"],
    visibility: "confidential",
    folderId: "finance-budgets"
  },
  {
    id: "3",
    name: "Expense Report Template.docx",
    type: "Word",
    size: "0.5 MB",
    lastModified: "3 days ago",
    owner: "Sarah Johnson",
    ownerAvatar: "SJ",
    department: "Finance",
    status: "approved",
    tags: ["Finance", "Template", "Expense"],
    visibility: "public",
    folderId: "finance-templates"
  },
  
  // HR Documents
  {
    id: "4", 
    name: "Employee Handbook 2024.docx",
    type: "Word",
    size: "1.8 MB",
    lastModified: "1 day ago",
    owner: "HR Department",
    ownerAvatar: "HR",
    collaborators: [
      { name: "Lisa Martinez", avatar: "LM" },
      { name: "Ahmed Al-Rashid", avatar: "AR" },
      { name: "Sarah Johnson", avatar: "SJ" }
    ],
    department: "Human Resources",
    status: "pending",
    tags: ["HR", "Handbook", "Policy"],
    visibility: "public",
    folderId: "hr-policies"
  },
  {
    id: "5",
    name: "Performance Review Form.pdf",
    type: "PDF",
    size: "0.8 MB",
    lastModified: "2 days ago",
    owner: "Lisa Martinez",
    ownerAvatar: "LM",
    department: "Human Resources",
    status: "approved",
    tags: ["HR", "Performance", "Review"],
    visibility: "confidential",
    folderId: "hr-employees"
  },
  {
    id: "6",
    name: "Onboarding Checklist.pdf",
    type: "PDF",
    size: "0.6 MB",
    lastModified: "4 days ago",
    owner: "HR Department",
    ownerAvatar: "HR",
    department: "Human Resources",
    status: "approved",
    tags: ["HR", "Onboarding", "Checklist"],
    visibility: "public",
    folderId: "hr-processes"
  },
  
  // Engineering Documents
  {
    id: "7",
    name: "Project Proposal - Ruya 2.0.pptx",
    type: "PowerPoint",
    size: "5.2 MB", 
    lastModified: "3 days ago",
    owner: "Ahmed Al-Rashid",
    ownerAvatar: "AR",
    collaborators: [
      { name: "David Kim", avatar: "DK" },
      { name: "Emma Wilson", avatar: "EW" },
      { name: "John Smith", avatar: "JS" },
      { name: "Mike Chen", avatar: "MC" },
      { name: "Lisa Martinez", avatar: "LM" }
    ],
    department: "Engineering",
    status: "revision",
    tags: ["Project", "Engineering", "Proposal"],
    visibility: "confidential",
    folderId: "eng-projects"
  },
  {
    id: "8",
    name: "API Documentation.md",
    type: "Markdown",
    size: "0.3 MB",
    lastModified: "5 days ago",
    owner: "David Kim",
    ownerAvatar: "DK",
    department: "Engineering",
    status: "approved",
    tags: ["Engineering", "API", "Documentation"],
    visibility: "public",
    folderId: "eng-docs"
  },
  {
    id: "9",
    name: "Database Schema.sql",
    type: "SQL",
    size: "0.4 MB",
    lastModified: "1 week ago",
    owner: "Ahmed Al-Rashid",
    ownerAvatar: "AR",
    department: "Engineering",
    status: "approved",
    tags: ["Engineering", "Database", "Schema"],
    visibility: "confidential",
    folderId: "eng-docs"
  },
  
  // Marketing Documents
  {
    id: "10",
    name: "Brand Guidelines.pdf",
    type: "PDF",
    size: "3.1 MB",
    lastModified: "1 week ago",
    owner: "Emma Wilson",
    ownerAvatar: "EW",
    department: "Marketing",
    status: "approved",
    tags: ["Marketing", "Brand", "Guidelines"],
    visibility: "public",
    folderId: "marketing-brand"
  },
  {
    id: "11",
    name: "Social Media Calendar.xlsx",
    type: "Excel",
    size: "0.7 MB",
    lastModified: "2 days ago",
    owner: "Emma Wilson",
    ownerAvatar: "EW",
    department: "Marketing",
    status: "pending",
    tags: ["Marketing", "Social Media", "Calendar"],
    visibility: "confidential",
    folderId: "marketing-campaigns"
  },
  
  // Sales Documents
  {
    id: "12",
    name: "Sales Report Q3.pdf",
    type: "PDF",
    size: "1.9 MB",
    lastModified: "3 days ago",
    owner: "John Smith",
    ownerAvatar: "JS",
    department: "Sales",
    status: "approved",
    tags: ["Sales", "Report", "Q3"],
    visibility: "confidential",
    folderId: "sales-reports"
  },
  {
    id: "13",
    name: "Client Presentation Template.pptx",
    type: "PowerPoint",
    size: "2.8 MB",
    lastModified: "1 week ago",
    owner: "Sales Team",
    ownerAvatar: "ST",
    department: "Sales",
    status: "approved",
    tags: ["Sales", "Presentation", "Template"],
    visibility: "public",
    folderId: "sales-templates"
  }
];

const mockNotifications: Notification[] = [
  {
    id: "1",
    title: "Document Approved",
    message: "Q3 Financial Report.pdf has been approved by Sarah Johnson",
    type: "success",
    timestamp: "5 minutes ago",
    read: false,
    actionUrl: "/document/1"
  },
  {
    id: "2",
    title: "New Document Uploaded",
    message: "Budget Analysis 2024.xlsx has been uploaded to Finance folder",
    type: "info",
    timestamp: "1 hour ago",
    read: false,
    actionUrl: "/document/2"
  },
  {
    id: "3",
    title: "Document Requires Review",
    message: "Employee Handbook 2024.docx is pending your review",
    type: "warning",
    timestamp: "2 hours ago",
    read: true,
    actionUrl: "/document/4"
  },
  {
    id: "4",
    title: "Access Request",
    message: "David Kim requested access to Project Proposal - Ruya 2.0.pptx",
    type: "info",
    timestamp: "3 hours ago",
    read: true,
    actionUrl: "/document/7"
  },
  {
    id: "5",
    title: "Document Deleted",
    message: "Old Template.docx has been permanently deleted",
    type: "error",
    timestamp: "1 day ago",
    read: true
  },
  {
    id: "6",
    title: "System Maintenance",
    message: "Scheduled maintenance will occur tonight from 11 PM to 1 AM",
    type: "warning",
    timestamp: "2 days ago",
    read: true
  }
];

const mockFolders: Folder[] = [
  {
    id: "finance",
    name: "Finance",
    children: [
      { 
        id: "finance-reports", 
        name: "Reports",
        children: [
          { id: "finance-reports-monthly", name: "Monthly Reports" },
          { id: "finance-reports-quarterly", name: "Quarterly Reports" }
        ]
      },
      { 
        id: "finance-budgets", 
        name: "Budgets",
        children: [
          { id: "finance-budgets-annual", name: "Annual Budgets" },
          { id: "finance-budgets-department", name: "Department Budgets" }
        ]
      },
      { id: "finance-templates", name: "Templates" },
      { id: "finance-legal", name: "Legal Documents" }
    ]
  },
  {
    id: "hr",
    name: "Human Resources",
    children: [
      { 
        id: "hr-policies", 
        name: "Policies",
        children: [
          { id: "hr-policies-company", name: "Company Policies" },
          { id: "hr-policies-employee", name: "Employee Policies" }
        ]
      },
      { 
        id: "hr-employees", 
        name: "Employee Records",
        children: [
          { id: "hr-employees-active", name: "Active Employees" },
          { id: "hr-employees-archived", name: "Archived Records" }
        ]
      },
      { id: "hr-processes", name: "Processes" },
      { id: "hr-training", name: "Training Materials" }
    ]
  },
  {
    id: "engineering",
    name: "Engineering",
    children: [
      { 
        id: "eng-projects", 
        name: "Projects",
        children: [
          { id: "eng-projects-active", name: "Active Projects" },
          { id: "eng-projects-completed", name: "Completed Projects" }
        ]
      },
      { 
        id: "eng-docs", 
        name: "Documentation",
        children: [
          { id: "eng-docs-api", name: "API Documentation" },
          { id: "eng-docs-technical", name: "Technical Specs" }
        ]
      },
      { id: "eng-code", name: "Code Repositories" },
      { id: "eng-testing", name: "Testing Documents" }
    ]
  },
  {
    id: "marketing",
    name: "Marketing",
    children: [
      { id: "marketing-brand", name: "Brand Assets" },
      { 
        id: "marketing-campaigns", 
        name: "Campaigns",
        children: [
          { id: "marketing-campaigns-digital", name: "Digital Campaigns" },
          { id: "marketing-campaigns-print", name: "Print Campaigns" }
        ]
      },
      { id: "marketing-research", name: "Market Research" },
      { id: "marketing-content", name: "Content Creation" }
    ]
  },
  {
    id: "sales",
    name: "Sales",
    children: [
      { id: "sales-reports", name: "Reports" },
      { id: "sales-templates", name: "Templates" },
      { id: "sales-leads", name: "Lead Management" },
      { id: "sales-contracts", name: "Contracts" }
    ]
  }
];

export function MainLayout({ userRole, onLogout }: MainLayoutProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(["finance", "hr", "engineering"]));
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [sortField, setSortField] = useState<keyof Document | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [selectedDocuments, setSelectedDocuments] = useState<Set<string>>(new Set());
  const [filterBy, setFilterBy] = useState<"all" | "status" | "type" | "department" | "owner">("all");
  const [groupBy, setGroupBy] = useState<"none" | "status" | "type" | "department" | "owner">("none");
  const [showFilters, setShowFilters] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState<string[]>([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const filteredDocuments = mockDocuments.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesFolder = selectedFolder ? doc.folderId === selectedFolder : true;
    
    return matchesSearch && matchesFolder;
  }).sort((a, b) => {
    if (!sortField) return 0;
    
    let aValue = a[sortField];
    let bValue = b[sortField];
    
    // Handle different field types
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      aValue = aValue.toLowerCase();
      bValue = bValue.toLowerCase();
    }
    
    if (sortDirection === 'asc') {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
    } else {
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
    }
  });

  const toggleFolder = (folderId: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(folderId)) {
      newExpanded.delete(folderId);
    } else {
      newExpanded.add(folderId);
    }
    setExpandedFolders(newExpanded);
  };

  const getVisibilityIcon = (visibility: Document["visibility"]) => {
    return visibility === "public" ? <Globe className="w-3 h-3" /> : <Lock className="w-3 h-3" />;
  };

  const handleDocumentAction = (action: string, docId: string) => {
    console.log(`${action} document ${docId}`);
    // Implement actual CRUD operations here
  };

  const handleVisibilityToggle = (docId: string, newVisibility: Document["visibility"]) => {
    console.log(`Toggle visibility for document ${docId} to ${newVisibility}`);
    // Implement visibility toggle here
  };

  const handleSort = (field: keyof Document) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getSortIcon = (field: keyof Document) => {
    if (sortField !== field) {
      return <SortAsc className="w-3 h-3 opacity-50" />;
    }
    return sortDirection === 'asc' ? 
      <SortAsc className="w-3 h-3" /> : 
      <SortAsc className="w-3 h-3 rotate-180" />;
  };

  const handleDocumentSelect = (docId: string, checked: boolean) => {
    const newSelected = new Set(selectedDocuments);
    if (checked) {
      newSelected.add(docId);
    } else {
      newSelected.delete(docId);
    }
    setSelectedDocuments(newSelected);
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedDocuments(new Set(filteredDocuments.map(doc => doc.id)));
    } else {
      setSelectedDocuments(new Set());
    }
  };

  const handleBulkOperation = (operation: string) => {
    console.log(`Bulk ${operation} for documents:`, Array.from(selectedDocuments));
    // Implement bulk operations here
    setSelectedDocuments(new Set());
  };

  const getAvatarBackground = (avatar: string) => {
    const colors = [
      'bg-primary',
      'bg-secondary', 
      'bg-accent',
      'bg-emerald-500',
      'bg-blue-500',
      'bg-purple-500',
      'bg-orange-500',
      'bg-pink-500',
      'bg-indigo-500',
      'bg-teal-500'
    ];
    const index = avatar.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const renderMultipleAvatars = (doc: Document, size: "sm" | "md" = "sm", showOnHover: boolean = false) => {
    const allPeople = [
      { name: doc.owner, avatar: doc.ownerAvatar || doc.owner.substring(0, 2).toUpperCase() },
      ...(doc.collaborators || [])
    ];
    
    const displayCount = Math.min(3, allPeople.length);
    const remainingCount = allPeople.length - displayCount;
    
    const avatarSize = size === "sm" ? "w-6 h-6" : "w-5 h-5";
    const textSize = size === "sm" ? "text-xs" : "text-xs";
    
    return (
      <div className={`flex items-center space-x-1 ${showOnHover ? 'opacity-0 group-hover:opacity-100 transition-opacity duration-200' : ''}`}>
        {allPeople.slice(0, displayCount).map((person, index) => (
          <Avatar key={`${doc.id}-${person.avatar}-${index}`} className={`${avatarSize} border-2 border-background`}>
            <AvatarFallback className={`${getAvatarBackground(person.avatar)} text-white ${textSize} font-medium`}>
              {person.avatar}
            </AvatarFallback>
          </Avatar>
        ))}
        {remainingCount > 0 && (
          <Avatar className={`${avatarSize} border-2 border-background`}>
            <AvatarFallback className="bg-muted text-muted-foreground text-xs font-medium">
              +{remainingCount}
            </AvatarFallback>
          </Avatar>
        )}
      </div>
    );
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      console.log('Uploading file:', file.name);
      
      // Create a new document object
      const newDocument: Document = {
        id: Date.now().toString(),
        name: file.name,
        type: file.name.split('.').pop()?.toUpperCase() || 'FILE',
        size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
        lastModified: 'Just now',
        owner: userRole === 'admin' ? 'Admin User' : 'Current User',
        ownerAvatar: userRole === 'admin' ? 'AU' : 'CU',
        department: 'General',
        status: 'pending',
        tags: ['Uploaded'],
        visibility: 'public',
        folderId: selectedFolder || undefined
      };
      
      // Add to mock documents (in real app, this would be an API call)
      mockDocuments.unshift(newDocument);
      
      // Reset file input
      event.target.value = '';
      setShowUploadModal(false);
    }
  };

  const generateSearchSuggestions = (query: string): string[] => {
    if (query.length < 2) return [];
    
    const allSuggestions = new Set<string>();
    
    // Add document names
    mockDocuments.forEach(doc => {
      if (doc.name.toLowerCase().includes(query.toLowerCase())) {
        allSuggestions.add(doc.name);
      }
    });
    
    // Add tags
    mockDocuments.forEach(doc => {
      doc.tags.forEach(tag => {
        if (tag.toLowerCase().includes(query.toLowerCase())) {
          allSuggestions.add(tag);
        }
      });
    });
    
    // Add departments
    const departments = [...new Set(mockDocuments.map(doc => doc.department))];
    departments.forEach(dept => {
      if (dept.toLowerCase().includes(query.toLowerCase())) {
        allSuggestions.add(dept);
      }
    });
    
    // Add owners
    const owners = [...new Set(mockDocuments.map(doc => doc.owner))];
    owners.forEach(owner => {
      if (owner.toLowerCase().includes(query.toLowerCase())) {
        allSuggestions.add(owner);
      }
    });
    
    return Array.from(allSuggestions).slice(0, 5);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    
    if (query.length >= 2) {
      const suggestions = generateSearchSuggestions(query);
      setSearchSuggestions(suggestions);
      setShowSearchSuggestions(suggestions.length > 0);
    } else {
      setShowSearchSuggestions(false);
      setSearchSuggestions([]);
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      setShowSearchSuggestions(false);
      // Search is already handled by filteredDocuments
      console.log('Searching for:', searchQuery);
    } else if (e.key === 'Escape') {
      setShowSearchSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion);
    setShowSearchSuggestions(false);
  };

  const unreadNotifications = mockNotifications.filter(n => !n.read).length;

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const selectFolder = (folderId: string | null) => {
    setSelectedFolder(folderId);
  };

  const renderFolderTree = (folders: Folder[], level: number = 0) => {
    if (sidebarCollapsed) {
      return folders.map((folder) => (
        <Button 
          key={folder.id}
          variant="ghost" 
          size="sm"
          className={`w-full justify-center nav-item h-8 text-xs ${
            selectedFolder === folder.id ? 'bg-primary/5 text-primary' : ''
          }`}
          onClick={() => selectFolder(folder.id)}
        >
          <Folder className="w-4 h-4" />
        </Button>
      ));
    }

    return folders.map((folder) => (
      <div key={folder.id}>
        <Button 
          variant="ghost" 
          size="sm"
          className={`w-full justify-start nav-item h-8 text-xs ${level === 0 ? 'pl-3' : `pl-${6 + level * 3}`} ${
            selectedFolder === folder.id ? 'bg-primary/5 text-primary' : ''
          }`}
          onClick={() => {
            if (folder.children && folder.children.length > 0) {
              toggleFolder(folder.id);
            }
            selectFolder(folder.id);
          }}
        >
          {folder.children && folder.children.length > 0 ? (
            expandedFolders.has(folder.id) ? (
              <ChevronDown className="w-3 h-3 mr-2" />
            ) : (
              <ChevronRight className="w-3 h-3 mr-2" />
            )
          ) : (
            <div className="w-3 h-3 mr-2" />
          )}
          <Folder className="w-4 h-4 mr-2" />
          {folder.name}
        </Button>
        {expandedFolders.has(folder.id) && folder.children && folder.children.length > 0 && (
          <div className={`ml-${6 + level * 3} space-y-1`}>
            {renderFolderTree(folder.children, level + 1)}
          </div>
        )}
      </div>
    ));
  };

  const getFileIcon = (type: string, size: "sm" | "lg" = "sm") => {
    const iconSize = size === "lg" ? "w-16 h-16" : "w-5 h-5";
    const strokeWidth = size === "lg" ? 1 : 2;
    
    switch (type.toLowerCase()) {
      case 'pdf':
        return <FileText className={`${iconSize}`} style={{color: '#585858'}} strokeWidth={strokeWidth} />;
      case 'word':
      case 'docx':
      case 'doc':
        return <FileText className={`${iconSize}`} style={{color: '#585858'}} strokeWidth={strokeWidth} />;
      case 'excel':
      case 'xlsx':
        return <FileSpreadsheet className={`${iconSize}`} style={{color: '#585858'}} strokeWidth={strokeWidth} />;
      case 'powerpoint':
      case 'pptx':
        return <Presentation className={`${iconSize}`} style={{color: '#585858'}} strokeWidth={strokeWidth} />;
      case 'markdown':
      case 'md':
        return <Code className={`${iconSize}`} style={{color: '#585858'}} strokeWidth={strokeWidth} />;
      case 'sql':
        return <Database className={`${iconSize}`} style={{color: '#585858'}} strokeWidth={strokeWidth} />;
      default:
        return <File className={`${iconSize}`} style={{color: '#585858'}} strokeWidth={strokeWidth} />;
    }
  };

  const getStatusBadge = (status: Document["status"]) => {
    const variants = {
      pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
      approved: "bg-primary/5 text-primary border-primary/20", 
      revision: "bg-orange-100 text-orange-800 border-orange-200"
    };
    
    return (
      <Badge className={`${variants[status]} text-xs px-2 py-1 border`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const canSeeFullMetadata = userRole === "admin";
  const canSeeVersioning = userRole === "admin" || userRole === "manager";

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className={`${sidebarCollapsed ? 'w-16' : 'w-64'} bg-card border-r border-border flex flex-col transition-all duration-300`}>
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center">
            
            {!sidebarCollapsed && (
              <>
                <img src={logo} alt="Ruya" className="w-8 h-8" />
                <div className="ml-3">
                  <h2 className="font-semibold text-sm">Ruya DMS</h2>
                  <p className="text-xs text-muted-foreground capitalize">{userRole}</p>
                </div>
              </>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleSidebar}
              className="p-1 h-8 w-8 ml-auto"
            >
              <Menu className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 p-4 space-y-2">
          <div className="space-y-1">
            <Button 
              variant="ghost" 
              size="sm"
              className={`w-full justify-start nav-item h-8 text-xs ${
                selectedFolder === null ? 'bg-primary/5 text-primary' : ''
              }`}
              onClick={() => selectFolder(null)}
            >
              <FolderOpen className="w-3 h-3" />
              {!sidebarCollapsed && <span className="ml-2">All Documents</span>}
            </Button>
            <Button variant="ghost" size="sm" className="w-full justify-start nav-item h-8 text-xs">
              <Users className="w-3 h-3" />
              {!sidebarCollapsed && <span className="ml-2">Shared with Me</span>}
            </Button>
            {userRole !== "employee" && (
              <Button variant="ghost" size="sm" className="w-full justify-start nav-item h-8 text-xs">
                <Shield className="w-3 h-3" />
                {!sidebarCollapsed && (
                  <>
                    <span className="ml-2">Pending Approvals</span>
                    <Badge className="ml-auto bg-accent text-accent-foreground text-xs">3</Badge>
                  </>
                )}
              </Button>
            )}
            <Button variant="ghost" size="sm" className="w-full justify-start nav-item h-8 text-xs">
              <Activity className="w-3 h-3" />
              {!sidebarCollapsed && <span className="ml-2">Recent Activity</span>}
            </Button>
          </div>

          <Separator />

          {/* Folder Tree */}
          <div className="space-y-1">
            {!sidebarCollapsed && (
              <div className="flex items-center justify-between px-3 py-2">
                <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Folders
                </div>
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                  <Plus className="w-3 h-3" />
                </Button>
              </div>
            )}
            <div className="max-h-[512px] overflow-y-auto space-y-1">
              {renderFolderTree(mockFolders)}
            </div>
          </div>
        </div>

        {/* User Menu */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center justify-center">
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                {userRole[0].toUpperCase()}
              </AvatarFallback>
            </Avatar>
            {!sidebarCollapsed && (
              <>
                <div className="flex-1 min-w-0 ml-3">
                  <p className="text-sm font-medium truncate">Demo User</p>
                  <p className="text-xs text-muted-foreground capitalize">{userRole}</p>
                </div>
                <Button variant="ghost" size="sm" onClick={onLogout} className="ml-2">
                  <LogOut className="w-4 h-4" />
                </Button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="h-16 bg-card border-b border-border flex items-center justify-between px-6">
          <div className="flex items-center flex-1 max-w-lg">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search documents, tags, or content..."
                className="pl-10 focus:bg-accent-1"
                value={searchQuery}
                onChange={handleSearchChange}
                onKeyDown={handleSearchKeyDown}
              />
              {/* Search Suggestions Dropdown */}
              {showSearchSuggestions && searchSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-md shadow-lg z-50 max-h-60 overflow-y-auto">
                  {searchSuggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      className="w-full px-3 py-2 text-left text-sm hover:bg-accent-1 transition-colors"
                      onClick={() => handleSuggestionClick(suggestion)}
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            {userRole === "admin" && (
              <>
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  onChange={handleFileUpload}
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.md,.csv"
                />
                
              </>
            )}
            {userRole !== "employee" && (
              <div className="relative">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="relative"
                  onClick={() => setShowNotifications(!showNotifications)}
                >
                  <Bell className="w-4 h-4" />
                  {unreadNotifications > 0 && (
                    <Badge className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center p-0">
                      {unreadNotifications}
                    </Badge>
                  )}
                </Button>
                {/* Notifications Dropdown */}
                {showNotifications && (
                  <div className="absolute right-0 top-10 bg-card border border-border rounded-md shadow-lg z-50 w-80 max-h-96 overflow-y-auto">
                    <div className="p-3 border-b border-border">
                      <h3 className="font-semibold text-sm">Notifications</h3>
                    </div>
                    <div className="py-1">
                      {mockNotifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`px-3 py-3 border-b border-border last:border-b-0 hover:bg-accent-1 transition-colors ${
                            !notification.read ? 'bg-primary/5' : ''
                          }`}
                        >
                          <div className="flex items-start space-x-3">
                            <div className={`w-2 h-2 rounded-full mt-2 ${
                              notification.type === 'success' ? 'bg-green-500' :
                              notification.type === 'warning' ? 'bg-yellow-500' :
                              notification.type === 'error' ? 'bg-red-500' :
                              'bg-blue-500'
                            }`} />
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm">{notification.title}</p>
                              <p className="text-xs text-muted-foreground mt-1">{notification.message}</p>
                              <p className="text-xs text-muted-foreground mt-1">{notification.timestamp}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
            <Button variant="ghost" size="sm">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Document List */}
          <div className="flex-1 flex flex-col">
            {/* List Header */}
            <div className="p-4 border-b border-border bg-muted/30">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Documents</h3>
                <div className="flex items-center space-x-2">
                  
                  <div className="relative">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => setShowFilters(!showFilters)}
                      className={showFilters ? "bg-accent-1" : ""}
                    >
                      <Filter className="w-4 h-4" />
                    </Button>
                    {showFilters && (
                      <div className="absolute right-0 top-8 bg-card border border-border rounded-md shadow-lg z-20 min-w-48">
                        <div className="p-2 space-y-1">
                          <div className="px-3 py-2 text-xs font-medium text-muted-foreground">Filter By</div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`w-full justify-start text-xs ${filterBy === "all" ? "bg-accent-1" : ""}`}
                            onClick={() => setFilterBy("all")}
                          >
                            All Documents
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`w-full justify-start text-xs ${filterBy === "status" ? "bg-accent-1" : ""}`}
                            onClick={() => setFilterBy("status")}
                          >
                            Status
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`w-full justify-start text-xs ${filterBy === "type" ? "bg-accent-1" : ""}`}
                            onClick={() => setFilterBy("type")}
                          >
                            Type
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`w-full justify-start text-xs ${filterBy === "department" ? "bg-accent-1" : ""}`}
                            onClick={() => setFilterBy("department")}
                          >
                            Department
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`w-full justify-start text-xs ${filterBy === "owner" ? "bg-accent-1" : ""}`}
                            onClick={() => setFilterBy("owner")}
                          >
                            Owner
                          </Button>
                          <div className="border-t border-border my-1"></div>
                          <div className="px-3 py-2 text-xs font-medium text-muted-foreground">Group By</div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`w-full justify-start text-xs ${groupBy === "none" ? "bg-accent-1" : ""}`}
                            onClick={() => setGroupBy("none")}
                          >
                            No Grouping
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`w-full justify-start text-xs ${groupBy === "status" ? "bg-accent-1" : ""}`}
                            onClick={() => setGroupBy("status")}
                          >
                            Status
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`w-full justify-start text-xs ${groupBy === "type" ? "bg-accent-1" : ""}`}
                            onClick={() => setGroupBy("type")}
                          >
                            Type
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`w-full justify-start text-xs ${groupBy === "department" ? "bg-accent-1" : ""}`}
                            onClick={() => setGroupBy("department")}
                          >
                            Department
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`w-full justify-start text-xs ${groupBy === "owner" ? "bg-accent-1" : ""}`}
                            onClick={() => setGroupBy("owner")}
                          >
                            Owner
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center border rounded-md">
                    <Button 
                      variant="ghost"
                      size="sm"
                      onClick={() => setViewMode("list")}
                      className={`rounded-r-none border-r ${viewMode === "list" ? "bg-primary/5 text-primary" : ""}`}
                    >
                      <List className="w-4 h-4" />
                    </Button>
                    <Button 
                      variant="ghost"
                      size="sm"
                      onClick={() => setViewMode("grid")}
                      className={`rounded-l-none ${viewMode === "grid" ? "bg-primary/5 text-primary" : ""}`}
                    >
                      <Grid3X3 className="w-4 h-4" />
                    </Button>
                  </div>
                  {userRole === "admin" && (
                    <>
                      <input
                        type="file"
                        id="file-upload-header"
                        className="hidden"
                        onChange={handleFileUpload}
                        accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.md,.csv"
                      />
                        <label htmlFor="file-upload-header">
                          <Button variant="secondary" size="sm" asChild>
                            <span className="cursor-pointer">
                              <Upload className="w-4 h-4 mr-2" />
                              Upload
                            </span>
                          </Button>
                        </label>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Bulk Operations Bar */}
            {selectedDocuments.size > 0 && (
              <div className="p-4 border-b border-border bg-primary/5 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <span className="text-sm font-medium text-primary">
                    {selectedDocuments.size} document{selectedDocuments.size !== 1 ? 's' : ''} selected
                  </span>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setSelectedDocuments(new Set())}
                    className="text-xs"
                  >
                    Clear Selection
                  </Button>
                </div>
                <div className="flex items-center space-x-2">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleBulkOperation("download")}
                    className="text-xs"
                  >
                    <Download className="w-3 h-3 mr-1" />
                    Download
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleBulkOperation("share")}
                    className="text-xs"
                  >
                    <Share className="w-3 h-3 mr-1" />
                    Share
                  </Button>
                  {userRole === "admin" && (
                    <>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleBulkOperation("mark-confidential")}
                        className="text-xs"
                      >
                        <Lock className="w-3 h-3 mr-1" />
                        Mark Confidential
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleBulkOperation("mark-public")}
                        className="text-xs"
                      >
                        <Globe className="w-3 h-3 mr-1" />
                        Mark Public
                      </Button>
                    </>
                  )}
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleBulkOperation("delete")}
                    className="text-xs text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-3 h-3 mr-1" />
                    Delete
                  </Button>
                </div>
              </div>
            )}

            {/* Document Items */}
            <div className="flex-1 overflow-y-auto">
              {viewMode === "list" ? (
                // List View - Table Grid
                <div>
                  {/* Table Header */}
                  <div className="grid grid-cols-12 gap-4 px-4 py-3 border-b border-border bg-muted/20 text-xs font-medium text-muted-foreground">
                    <div className="col-span-1 flex items-center">
                      <Checkbox 
                        checked={filteredDocuments.length > 0 && selectedDocuments.size === filteredDocuments.length}
                        onCheckedChange={handleSelectAll}
                        className="mr-2"
                      />
                    </div>
                    <button 
                      className="col-span-4 flex items-center space-x-2 hover:text-foreground transition-colors"
                      onClick={() => handleSort('name')}
                    >
                      <span>Name</span>
                      {getSortIcon('name')}
                    </button>
                    <button 
                      className="col-span-2 flex items-center space-x-2 hover:text-foreground transition-colors"
                      onClick={() => handleSort('type')}
                    >
                      <span>Type</span>
                      {getSortIcon('type')}
                    </button>
                    <button 
                      className="col-span-1 flex items-center space-x-2 hover:text-foreground transition-colors"
                      onClick={() => handleSort('size')}
                    >
                      <span>Size</span>
                      {getSortIcon('size')}
                    </button>
                    <button 
                      className="col-span-2 flex items-center space-x-2 hover:text-foreground transition-colors"
                      onClick={() => handleSort('status')}
                    >
                      <span>Status</span>
                      {getSortIcon('status')}
                    </button>
                    <button 
                      className="col-span-2 flex items-center space-x-2 hover:text-foreground transition-colors"
                      onClick={() => handleSort('lastModified')}
                    >
                      <span>Modified</span>
                      {getSortIcon('lastModified')}
                    </button>
                  </div>
                  
                  {/* Folders */}
                  {selectedFolder && mockFolders.flatMap(f => f.children || []).filter(child => child.parentId === selectedFolder || (child.children && child.children.some(c => c.id === selectedFolder))).map((folder) => (
                    <div 
                      key={folder.id} 
                      className="grid grid-cols-12 gap-4 px-4 py-3 border-b border-border hover:bg-accent-1 transition-colors cursor-pointer"
                      onClick={() => selectFolder(folder.id)}
                    >
                      <div className="col-span-5 flex items-center space-x-3">
                        <Folder className="w-5 h-5 text-yellow-500" strokeWidth={1.5} />
                        <span className="font-medium text-sm">{folder.name}</span>
                      </div>
                      <div className="col-span-2 text-sm text-muted-foreground">Folder</div>
                      <div className="col-span-1 text-sm text-muted-foreground">—</div>
                      <div className="col-span-2"></div>
                      <div className="col-span-2"></div>
                    </div>
                  ))}
                  
                  {/* Documents */}
                  {filteredDocuments.map((doc) => (
                    <div key={doc.id} className="grid grid-cols-12 gap-4 px-4 py-3 border-b border-border hover:bg-accent-1 transition-colors group">
                      <div className="col-span-1 flex items-center">
                        <Checkbox 
                          checked={selectedDocuments.has(doc.id)}
                          onCheckedChange={(checked) => handleDocumentSelect(doc.id, checked as boolean)}
                          className="mr-2"
                        />
                      </div>
                      <Link to={`/document/${doc.id}`} className="col-span-4 flex items-center space-x-3 cursor-pointer">
                        {getFileIcon(doc.type, "sm")}
                        <div className="flex items-center space-x-2 flex-1 min-w-0">
                          <span className="font-medium text-sm truncate">{doc.name}</span>
                          {userRole === "admin" && (
                            <div className="flex items-center text-muted-foreground">
                              {getVisibilityIcon(doc.visibility)}
                            </div>
                          )}
                        </div>
                        {doc.collaborators && doc.collaborators.length > 0 ? (
                          renderMultipleAvatars(doc, "sm", false)
                        ) : (
                          <Avatar className="w-6 h-6 ml-2">
                            <AvatarFallback className={`${getAvatarBackground(doc.ownerAvatar || doc.owner.substring(0, 2).toUpperCase())} text-white text-xs font-medium`}>
                              {doc.ownerAvatar}
                            </AvatarFallback>
                          </Avatar>
                        )}
                      </Link>
                      <div className="col-span-2 flex items-center text-sm text-muted-foreground">{doc.type}</div>
                      <div className="col-span-1 flex items-center text-sm text-muted-foreground">{doc.size}</div>
                      <div className="col-span-2 flex items-center">{getStatusBadge(doc.status)}</div>
                      <div className="col-span-2 flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">{doc.lastModified}</span>
                        <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="relative group/menu">
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                            <div className="absolute right-0 top-8 bg-card border border-border rounded-md shadow-lg opacity-0 invisible group-hover/menu:opacity-100 group-hover/menu:visible transition-all duration-200 z-10 min-w-48">
                              <div className="py-1">
                                <Button 
                                  variant="ghost" 
                                  className="w-full justify-start text-sm px-3 py-2"
                                  onClick={() => handleDocumentAction("view", doc.id)}
                                >
                                  <Eye className="w-4 h-4 mr-2" />
                                  View
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  className="w-full justify-start text-sm px-3 py-2"
                                  onClick={() => handleDocumentAction("edit", doc.id)}
                                >
                                  <Edit className="w-4 h-4 mr-2" />
                                  Edit
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  className="w-full justify-start text-sm px-3 py-2"
                                  onClick={() => handleDocumentAction("download", doc.id)}
                                >
                                  <Download className="w-4 h-4 mr-2" />
                                  Download
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  className="w-full justify-start text-sm px-3 py-2"
                                  onClick={() => handleDocumentAction("share", doc.id)}
                                >
                                  <Share className="w-4 h-4 mr-2" />
                                  Share
                                </Button>
                                {userRole === "admin" && (
                                  <>
                                    <div className="border-t border-border my-1"></div>
                                    <Button 
                                      variant="ghost" 
                                      className="w-full justify-start text-sm px-3 py-2"
                                      onClick={() => handleVisibilityToggle(doc.id, doc.visibility === "public" ? "confidential" : "public")}
                                    >
                                      {doc.visibility === "public" ? <Lock className="w-4 h-4 mr-2" /> : <Globe className="w-4 h-4 mr-2" />}
                                      Mark as {doc.visibility === "public" ? "Confidential" : "Public"}
                                    </Button>
                                    <div className="border-t border-border my-1"></div>
                                    <Button 
                                      variant="ghost" 
                                      className="w-full justify-start text-sm px-3 py-2 text-destructive hover:text-destructive"
                                      onClick={() => handleDocumentAction("delete", doc.id)}
                                    >
                                      <Trash2 className="w-4 h-4 mr-2" />
                                      Delete
                                    </Button>
                                  </>
                                )}
                                {userRole !== "admin" && (
                                  <>
                                    <div className="border-t border-border my-1"></div>
                                    <Button 
                                      variant="ghost" 
                                      className="w-full justify-start text-sm px-3 py-2 text-destructive hover:text-destructive"
                                      onClick={() => handleDocumentAction("delete", doc.id)}
                                    >
                                      <Trash2 className="w-4 h-4 mr-2" />
                                      Delete
                                    </Button>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                // Grid View
                <div className="p-6 grid grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
                  {/* Folders in Grid */}
                  {selectedFolder && mockFolders.flatMap(f => f.children || []).filter(child => child.parentId === selectedFolder || (child.children && child.children.some(c => c.id === selectedFolder))).map((folder) => (
                    <div 
                      key={folder.id}
                      className="rounded-lg p-4 border border-transparent hover:border-border hover:bg-accent-1 transition-all duration-200 cursor-pointer group"
                      onClick={() => selectFolder(folder.id)}
                    >
                      <div className="flex flex-col items-center text-center space-y-3">
                        <Folder className="w-16 h-16 text-yellow-500" strokeWidth={1} />
                        <div className="w-full">
                          <h4 className="font-medium text-sm truncate">{folder.name}</h4>
                          <p className="text-xs text-muted-foreground mt-1">Folder</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {/* Documents in Grid */}
                  {filteredDocuments.map((doc) => (
                    <div 
                      key={doc.id} 
                      className="rounded-lg p-4 border border-transparent hover:border-border hover:bg-accent-1 transition-all duration-200 cursor-pointer group relative"
                    >
                      {/* Top Controls */}
                      <div className="absolute top-2 left-2 right-2 flex justify-between items-start opacity-0 group-hover:opacity-100 transition-opacity z-10">
                        {/* Top Left - Checkbox */}
                        <Checkbox 
                          checked={selectedDocuments.has(doc.id)}
                          onCheckedChange={(checked) => handleDocumentSelect(doc.id, checked as boolean)}
                          className="bg-background/80 backdrop-blur-sm border border-border/50"
                        />
                        
                        {/* Top Right - 3 Dots Menu */}
                        <div className="relative group/menu">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="h-8 w-8 p-0 bg-background/80 backdrop-blur-sm border border-border/50"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                          <div className="absolute right-0 top-9 bg-card border border-border rounded-md shadow-lg opacity-0 invisible group-hover/menu:opacity-100 group-hover/menu:visible transition-all duration-200 z-20 min-w-48">
                            <div className="py-1">
                              <Button 
                                variant="ghost" 
                                className="w-full justify-start text-sm px-3 py-2"
                                onClick={() => handleDocumentAction("view", doc.id)}
                              >
                                <Eye className="w-4 h-4 mr-2" />
                                View
                              </Button>
                              <Button 
                                variant="ghost" 
                                className="w-full justify-start text-sm px-3 py-2"
                                onClick={() => handleDocumentAction("edit", doc.id)}
                              >
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                              </Button>
                              <Button 
                                variant="ghost" 
                                className="w-full justify-start text-sm px-3 py-2"
                                onClick={() => handleDocumentAction("download", doc.id)}
                              >
                                <Download className="w-4 h-4 mr-2" />
                                Download
                              </Button>
                              <Button 
                                variant="ghost" 
                                className="w-full justify-start text-sm px-3 py-2"
                                onClick={() => handleDocumentAction("share", doc.id)}
                              >
                                <Share className="w-4 h-4 mr-2" />
                                Share
                              </Button>
                              {userRole === "admin" && (
                                <>
                                  <div className="border-t border-border my-1"></div>
                                  <Button 
                                    variant="ghost" 
                                    className="w-full justify-start text-sm px-3 py-2"
                                    onClick={() => handleVisibilityToggle(doc.id, doc.visibility === "public" ? "confidential" : "public")}
                                  >
                                    {doc.visibility === "public" ? <Lock className="w-4 h-4 mr-2" /> : <Globe className="w-4 h-4 mr-2" />}
                                    Mark as {doc.visibility === "public" ? "Confidential" : "Public"}
                                  </Button>
                                  <div className="border-t border-border my-1"></div>
                                  <Button 
                                    variant="ghost" 
                                    className="w-full justify-start text-sm px-3 py-2 text-destructive hover:text-destructive"
                                    onClick={() => handleDocumentAction("delete", doc.id)}
                                  >
                                    <Trash2 className="w-4 h-4 mr-2" />
                                    Delete
                                  </Button>
                                </>
                              )}
                              {userRole !== "admin" && (
                                <>
                                  <div className="border-t border-border my-1"></div>
                                  <Button 
                                    variant="ghost" 
                                    className="w-full justify-start text-sm px-3 py-2 text-destructive hover:text-destructive"
                                    onClick={() => handleDocumentAction("delete", doc.id)}
                                  >
                                    <Trash2 className="w-4 h-4 mr-2" />
                                    Delete
                                  </Button>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Document Content */}
                      <Link to={`/document/${doc.id}`} className="block">
                        <div className="flex flex-col items-center text-center space-y-3">
                          {getFileIcon(doc.type, "lg")}
                          <div className="w-full">
                            <h4 className="font-medium text-sm truncate mb-1">{doc.name}</h4>
                            <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground mb-2">
                              <span>{doc.type}</span>
                              <span>•</span>
                              <span>{doc.size}</span>
                            </div>
                            <div className="flex items-center justify-center space-x-2 relative">
                              {/* Status badge and visibility icon - hidden on hover */}
                              <div className="group-hover:opacity-0 transition-opacity duration-200 flex items-center space-x-2">
                                {getStatusBadge(doc.status)}
                                {userRole === "admin" && (
                                  <div className="flex items-center text-muted-foreground">
                                    {getVisibilityIcon(doc.visibility)}
                                  </div>
                                )}
                              </div>
                              {/* Avatars shown on hover in status badge position */}
                              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                {doc.collaborators && doc.collaborators.length > 0 ? (
                                  renderMultipleAvatars(doc, "md", false)
                                ) : (
                                  <Avatar className="w-5 h-5">
                                    <AvatarFallback className={`${getAvatarBackground(doc.ownerAvatar || doc.owner.substring(0, 2).toUpperCase())} text-white text-xs font-medium`}>
                                      {doc.ownerAvatar}
                                    </AvatarFallback>
                                  </Avatar>
                                )}
                              </div>
                            </div>
                            <p className="text-xs text-muted-foreground mt-2">{doc.lastModified}</p>
                          </div>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}