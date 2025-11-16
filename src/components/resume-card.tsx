"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import Markdown from "react-markdown";
import React from "react";

interface ResumeCardProps {
  logoUrl: string;
  altText: string;
  title: string;
  subtitle?: string;
  href?: string;
  badges?: readonly string[];
  period: string;
  description?: string;
}
export const ResumeCard = ({
  logoUrl,
  altText,
  title,
  subtitle,
  href,
  badges,
  period,
  description,
}: ResumeCardProps) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  const handleCardClick = (e: React.MouseEvent) => {
    if (description) {
      setIsExpanded(!isExpanded);
    }
  };

  const isExternalLink = href && (href.startsWith("http") || href.startsWith("https"));

  const cardContent = (
    <Card className="flex">
        <div className="flex-none">
          <Avatar className="border size-12 m-auto bg-muted-background dark:bg-foreground">
            <AvatarImage
              src={logoUrl}
              alt={altText}
              className="object-contain"
            />
            <AvatarFallback>{altText[0]}</AvatarFallback>
          </Avatar>
        </div>
        <div className="flex-grow ml-4 items-center flex-col group">
          <CardHeader>
            <div className="flex items-center gap-8 text-base">
              <h3 className="inline-flex items-center justify-center font-semibold leading-none text-xs sm:text-sm flex-1 min-w-0">
                {title}
                <ChevronRightIcon
                  className={cn(
                    "size-4 translate-x-0 transform opacity-0 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:opacity-100 ml-1",
                    isExpanded ? "rotate-90" : "rotate-0"
                  )}
                />
              </h3>
              <div className="text-xs sm:text-sm tabular-nums text-muted-foreground text-right whitespace-nowrap w-28 flex-shrink-0">
                {period}
              </div>
              {badges && (
                <span className="inline-flex gap-x-1 justify-end w-20 flex-shrink-0">
                  {badges.map((badge, index) => (
                    <Badge
                      variant="default"
                      className="align-middle text-xs bg-gradient-to-r from-violet-500 to-purple-600 text-white border-0 shadow-sm whitespace-nowrap"
                      key={index}
                    >
                      {badge}
                    </Badge>
                  ))}
                </span>
              )}
            </div>
            {subtitle && <div className="font-sans text-xs">{subtitle}</div>}
          </CardHeader>
          {description && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{
                opacity: isExpanded ? 1 : 0,

                height: isExpanded ? "auto" : 0,
              }}
              transition={{
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-2 text-xs sm:text-sm prose prose-sm dark:prose-invert max-w-none"
            >
              <Markdown
                components={{
                  a: ({ href, children, ...props }) => {
                    const isExternal = href && (href.startsWith("http") || href.startsWith("https"));
                    const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
                      e.stopPropagation(); // Prevent card click handler from firing
                    };
                    if (isExternal) {
                      return (
                        <a 
                          href={href} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          onClick={handleLinkClick}
                          {...props}
                        >
                          {children}
                        </a>
                      );
                    }
                    return (
                      <a 
                        href={href} 
                        onClick={handleLinkClick}
                        {...props}
                      >
                        {children}
                      </a>
                    );
                  },
                }}
              >
                {description}
              </Markdown>
            </motion.div>
          )}
        </div>
      </Card>
  );

  // If there's a description, use a div instead of Link to avoid nested links
  if (description) {
    return (
      <div onClick={handleCardClick} className="block cursor-pointer">
        {cardContent}
      </div>
    );
  }

  return (
    <Link
      href={href || "#"}
      className="block cursor-pointer"
      target={isExternalLink ? "_blank" : undefined}
      rel={isExternalLink ? "noopener noreferrer" : undefined}
    >
      {cardContent}
    </Link>
  );
};
