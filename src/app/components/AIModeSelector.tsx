import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Zap } from 'lucide-react';
import { cn } from './ui/utils';
import { AIModeSelectorConfig, AIModeConfig } from '../config/domains';

export type AIMode = 'agent' | 'agentic';

interface AIModeSelectorProps {
  selectedMode: AIMode;
  onModeChange: (mode: AIMode) => void;
  primaryColor?: string;
  config: AIModeSelectorConfig; // Configuration from JSON
}

// Icon mapping helper
const getIconComponent = (iconType: 'zap' | 'sparkles') => {
  const iconMap = {
    zap: Zap,
    sparkles: Sparkles,
  };
  return iconMap[iconType];
};

export function AIModeSelector({ selectedMode, onModeChange, primaryColor = '#4169E1', config }: AIModeSelectorProps) {
  // Get the current mode's status label from configuration
  const currentModeConfig = config.modes.find(m => m.id === selectedMode);
  const statusLabel = currentModeConfig?.statusLabel || 'Mode active';

  return (
    <div className="border-b dark:border-white/10 bg-gradient-to-br from-white via-gray-50 to-white dark:from-[#1a1a1a] dark:via-[#151515] dark:to-[#1a1a1a]">
      <div className="px-4 sm:px-6 py-1.5 sm:py-2">
        <div className="mx-auto max-w-full">
          {/* Desktop: Horizontal Layout | Mobile: Vertical Layout */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 lg:gap-6">
            
            {/* Header Section - Left side on desktop */}
            <div className="flex-shrink-0 lg:max-w-xs">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500"></span>
                </span>
                {config.title}
              </h3>
              
              {/* Subtitle and Status Badge */}
              <div className="flex items-center justify-start gap-2 mt-1">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {config.subtitle}
                </p>
                
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                  className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10"
                >
                  <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-[10px] sm:text-xs font-medium text-gray-600 dark:text-gray-300 whitespace-nowrap">
                    {statusLabel}
                  </span>
                </motion.div>
              </div>
            </div>

            {/* Mode Selector - Right side on desktop, horizontally aligned */}
            <div 
              role="radiogroup" 
              aria-label={config.title}
              className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2 lg:gap-3 lg:max-w-2xl"
            >
              {config.modes.map((mode) => {
                const isSelected = selectedMode === mode.id;
                const Icon = getIconComponent(mode.iconType);

                return (
                  <motion.button
                    key={mode.id}
                    role="radio"
                    aria-checked={isSelected}
                    aria-label={`${mode.label}: ${mode.description}`}
                    onClick={() => onModeChange(mode.id)}
                    className={cn(
                      'relative group overflow-hidden rounded-xl border-2 transition-all duration-300',
                      'focus:outline-none focus:ring-4',
                      'hover:scale-[1.02] active:scale-[0.98]',
                      isSelected
                        ? `${mode.borderColor} ${mode.ringColor} shadow-lg`
                        : 'border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20'
                    )}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    initial={false}
                    animate={{
                      boxShadow: isSelected 
                        ? '0 10px 30px -10px rgba(0, 0, 0, 0.2)' 
                        : '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                    }}
                  >
                    {/* Background Gradient (visible when selected) */}
                    <AnimatePresence>
                      {isSelected && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className={cn(
                            'absolute inset-0 bg-gradient-to-br opacity-5',
                            mode.gradient
                          )}
                        />
                      )}
                    </AnimatePresence>

                    {/* Content */}
                    <div className={cn(
                      'relative p-2 sm:p-2.5 flex items-center gap-2.5',
                      'bg-white dark:bg-[#1a1a1a]',
                      isSelected && mode.bgColor
                    )}>
                      {/* Icon */}
                      <div
                        className={cn(
                          'relative flex-shrink-0 flex items-center justify-center h-7 w-7 sm:h-8 sm:w-8 rounded-lg transition-all duration-300',
                          isSelected
                            ? `bg-gradient-to-br ${mode.gradient} shadow-lg`
                            : 'bg-gray-100 dark:bg-white/5'
                        )}
                      >
                        <Icon
                          className={cn(
                            'h-3.5 w-3.5 sm:h-4 sm:w-4 transition-all duration-300',
                            isSelected ? 'text-white' : 'text-gray-400 dark:text-gray-500'
                          )}
                        />
                        
                        {/* Animated Ring on Selection */}
                        {isSelected && (
                          <motion.div
                            className={cn('absolute inset-0 rounded-lg border-2', mode.borderColor)}
                            initial={{ scale: 1, opacity: 0.5 }}
                            animate={{ 
                              scale: [1, 1.2, 1],
                              opacity: [0.5, 0, 0.5]
                            }}
                            transition={{ 
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          />
                        )}
                      </div>

                      {/* Text Content */}
                      <div className="flex-1 text-left min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <h4
                            className={cn(
                              'text-sm sm:text-base font-bold transition-colors duration-300 truncate',
                              isSelected
                                ? mode.color
                                : 'text-gray-700 dark:text-gray-200'
                            )}
                          >
                            {mode.label}
                          </h4>
                          
                          {/* Selected Badge */}
                          <AnimatePresence>
                            {isSelected && (
                              <motion.div
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                className={cn(
                                  'flex-shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide',
                                  `bg-gradient-to-r ${mode.gradient} text-white shadow-sm`
                                )}
                              >
                                Active
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                        
                        <p
                          className={cn(
                            'text-xs sm:text-sm transition-colors duration-300 truncate',
                            isSelected
                              ? 'text-gray-600 dark:text-gray-300'
                              : 'text-gray-500 dark:text-gray-400'
                          )}
                        >
                          {mode.description}
                        </p>
                      </div>

                      {/* Radio Circle Indicator */}
                      <div className="flex-shrink-0 flex items-center justify-center">
                        <div
                          className={cn(
                            'relative h-5 w-5 sm:h-6 sm:w-6 rounded-full border-2 transition-all duration-300',
                            isSelected
                              ? `${mode.borderColor} bg-white dark:bg-[#1a1a1a]`
                              : 'border-gray-300 dark:border-white/20 bg-white dark:bg-[#1a1a1a]'
                          )}
                        >
                          <AnimatePresence>
                            {isSelected && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0 }}
                                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                className={cn(
                                  'absolute inset-1 rounded-full bg-gradient-to-br',
                                  mode.gradient
                                )}
                              />
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Accent Line */}
                    <AnimatePresence>
                      {isSelected && (
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          exit={{ scaleX: 0 }}
                          transition={{ duration: 0.3 }}
                          className={cn(
                            'absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r origin-left',
                            mode.gradient
                          )}
                        />
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}