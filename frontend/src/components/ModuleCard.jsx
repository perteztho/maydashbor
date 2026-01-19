import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

export const ModuleCard = ({ id, title, description, icon: Icon, gradient, features, onOpen }) => {
  const handleOpenModule = () => {
    // Allow supply, contacts, calendar, and documents modules to open
    if ((id === 'supply' || id === 'contacts' || id === 'calendar' || id === 'documents') && onOpen) {
      onOpen(id);
    } else {
      toast.success(`Opening ${title}...`, {
        description: 'Module will be available soon!'
      });
    }
  };

  return (
    <Card className="module-card overflow-hidden bg-card/80 backdrop-blur-sm border-border/50 hover:border-border">
      <CardHeader className="space-y-4">
        {/* Icon */}
        <div className="flex items-start gap-4">
          <div 
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg"
            style={{ background: gradient }}
          >
            <Icon className="h-7 w-7" />
          </div>
          <div className="flex-1 min-w-0">
            <CardTitle className="text-xl font-bold leading-tight">
              {title}
            </CardTitle>
          </div>
        </div>
        
        {/* Description */}
        <CardDescription className="text-sm text-muted-foreground">
          {description}
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        {/* Features List */}
        <ul className="space-y-2">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
              <span 
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: gradient }}
              ></span>
              {feature}
            </li>
          ))}
        </ul>
      </CardContent>
      
      <CardFooter>
        <Button 
          className="btn-module w-full font-semibold text-white"
          style={{ background: gradient }}
          onClick={handleOpenModule}
        >
          OPEN MODULE
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
};
