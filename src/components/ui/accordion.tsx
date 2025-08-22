"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface AccordionContextType {
  activeItem: string | null
  setActiveItem: (value: string | null) => void
  collapsible: boolean
}

const AccordionContext = React.createContext<AccordionContextType | undefined>(undefined)

const Accordion = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    type?: "single" | "multiple"
    collapsible?: boolean
  }
>(({ className, collapsible = false, ...props }, ref) => {
  const [activeItem, setActiveItem] = React.useState<string | null>(null)

  return (
    <AccordionContext.Provider value={{ activeItem, setActiveItem, collapsible }}>
      <div
        ref={ref}
        className={cn("w-full", className)}
        {...props}
      />
    </AccordionContext.Provider>
  )
})
Accordion.displayName = "Accordion"

const AccordionItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    value: string
  }
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("border-b", className)}
    {...props}
  />
))
AccordionItem.displayName = "AccordionItem"

const AccordionTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    children: React.ReactNode
  }
>(({ className, children, ...props }, ref) => {
  const context = React.useContext(AccordionContext)
  if (!context) throw new Error("AccordionTrigger must be used within Accordion")
  
  const { activeItem, setActiveItem, collapsible } = context
  const itemValue = React.useContext(ItemContext)
  
  const isOpen = activeItem === itemValue
  
  const handleClick = () => {
    if (isOpen && collapsible) {
      setActiveItem(null)
    } else {
      setActiveItem(itemValue)
    }
  }

  return (
    <button
      ref={ref}
      type="button"
      className={cn(
        "flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180",
        className
      )}
      onClick={handleClick}
      {...props}
    >
      {children}
      <ChevronDown className={cn("h-4 w-4 shrink-0 transition-transform duration-200", isOpen && "rotate-180")} />
    </button>
  )
})
AccordionTrigger.displayName = "AccordionTrigger"

const AccordionContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  const context = React.useContext(AccordionContext)
  const itemValue = React.useContext(ItemContext)
  
  if (!context) throw new Error("AccordionContent must be used within Accordion")
  
  const { activeItem } = context
  const isOpen = activeItem === itemValue

  return (
    <div
      ref={ref}
      className={cn(
        "overflow-hidden text-sm transition-all",
        isOpen ? "animate-accordion-down" : "animate-accordion-up",
        className
      )}
      style={{
        height: isOpen ? "auto" : "0",
        overflow: isOpen ? "visible" : "hidden"
      }}
      {...props}
    >
      <div className="pb-4 pt-0">{children}</div>
    </div>
  )
})
AccordionContent.displayName = "AccordionContent"

const ItemContext = React.createContext<string>("")

const AccordionItemWrapper = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    value: string
  }
>(({ className, value, children, ...props }, ref) => (
  <ItemContext.Provider value={value}>
    <div
      ref={ref}
      className={cn("border-b", className)}
      {...props}
    >
      {children}
    </div>
  </ItemContext.Provider>
))
AccordionItemWrapper.displayName = "AccordionItemWrapper"

export { Accordion, AccordionItemWrapper as AccordionItem, AccordionTrigger, AccordionContent }
