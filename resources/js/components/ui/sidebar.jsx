import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "@/lib/utils"

// Sidebar context
const SidebarContext = React.createContext({
  isOpen: false,
  setIsOpen: () => {},
})

// Sidebar provider
function SidebarProvider({ children, defaultOpen = false }) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen)

  const value = React.useMemo(
    () => ({
      isOpen,
      setIsOpen,
    }),
    [isOpen]
  )

  return (
    <SidebarContext.Provider value={value}>
      {children}
    </SidebarContext.Provider>
  )
}

// Hook to use sidebar context
const useSidebar = () => {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider")
  }
  return context
}

// Main sidebar container
function Sidebar({ className, ...props }) {
  return (
    <div
      className={cn(
        "flex h-full w-64 flex-col border-r bg-background",
        className
      )}
      {...props}
    />
  )
}

// Sidebar content area
function SidebarContent({ className, ...props }) {
  return (
    <div
      className={cn("flex flex-1 flex-col overflow-hidden", className)}
      {...props}
    />
  )
}

// Sidebar header
function SidebarHeader({ className, ...props }) {
  return (
    <div
      className={cn("flex items-center border-b px-4 py-3", className)}
      {...props}
    />
  )
}

// Sidebar main content area
function SidebarMain({ className, ...props }) {
  return (
    <div
      className={cn("flex-1 overflow-auto p-4", className)}
      {...props}
    />
  )
}

// Sidebar footer
function SidebarFooter({ className, ...props }) {
  return (
    <div
      className={cn("border-t px-4 py-3", className)}
      {...props}
    />
  )
}

// Sidebar inset - the main content area when using sidebar layout
function SidebarInset({ className, ...props }) {
  return (
    <main
      className={cn(
        "flex flex-1 flex-col overflow-hidden",
        className
      )}
      {...props}
    />
  )
}

// Sidebar group - for grouping related items
function SidebarGroup({ className, ...props }) {
  return (
    <div
      className={cn("space-y-2", className)}
      {...props}
    />
  )
}

// Sidebar group label - header/title for sidebar groups
function SidebarGroupLabel({ className, ...props }) {
  return (
    <div
      className={cn(
        "px-2 py-1.5 text-xs font-medium text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

// Sidebar group content - content wrapper for group items
function SidebarGroupContent({ className, ...props }) {
  return (
    <div
      className={cn("space-y-1", className)}
      {...props}
    />
  )
}

// Sidebar menu - container for menu items
function SidebarMenu({ className, ...props }) {
  return (
    <ul
      className={cn("space-y-1", className)}
      {...props}
    />
  )
}

// Sidebar menu item - individual menu item wrapper
function SidebarMenuItem({ className, ...props }) {
  return (
    <li
      className={cn("", className)}
      {...props}
    />
  )
}

// Sidebar menu button - clickable menu button
const SidebarMenuButton = React.forwardRef(({
  className,
  isActive = false,
  asChild = false,
  ...props
}, ref) => {
  const baseClasses = cn(
    "flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
    "hover:bg-accent hover:text-accent-foreground",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    isActive && "bg-accent text-accent-foreground",
    className
  )

  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      ref={ref}
      className={baseClasses}
      {...props}
    />
  )
})

SidebarMenuButton.displayName = "SidebarMenuButton"

// Sidebar trigger - button to toggle sidebar open/closed
function SidebarTrigger({ className, ...props }) {
  const { isOpen, setIsOpen } = useSidebar()

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        "hover:bg-accent hover:text-accent-foreground",
        "h-9 w-9",
        className
      )}
      onClick={() => setIsOpen(!isOpen)}
      aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
      {...props}
    >
      <svg
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 6h16M4 12h16M4 18h16"
        />
      </svg>
    </button>
  )
}

export {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMain,
  SidebarFooter,
  SidebarInset,
  SidebarProvider,
  useSidebar,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
}
