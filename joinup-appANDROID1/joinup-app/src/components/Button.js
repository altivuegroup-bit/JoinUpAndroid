import React from 'react';
import { Text, TouchableOpacity, StyleSheet, ActivityIndicator, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../utils/theme';

const Button = ({ 
  title, 
  onPress, 
  variant = 'primary', 
  size = 'medium',
  icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  fullWidth = false,
  style 
}) => {
  const getButtonStyle = () => {
    const base = [styles.button, styles[`button_${size}`]];
    
    switch (variant) {
      case 'primary':
        base.push(styles.buttonPrimary);
        break;
      case 'secondary':
        base.push(styles.buttonSecondary);
        break;
      case 'outline':
        base.push(styles.buttonOutline);
        break;
      case 'ghost':
        base.push(styles.buttonGhost);
        break;
      case 'danger':
        base.push(styles.buttonDanger);
        break;
    }
    
    if (disabled || loading) {
      base.push(styles.buttonDisabled);
    }
    
    if (fullWidth) {
      base.push(styles.buttonFullWidth);
    }
    
    return base;
  };

  const getTextStyle = () => {
    const base = [styles.text, styles[`text_${size}`]];
    
    switch (variant) {
      case 'primary':
      case 'danger':
        base.push(styles.textLight);
        break;
      case 'secondary':
        base.push(styles.textPrimary);
        break;
      case 'outline':
      case 'ghost':
        base.push(styles.textPrimary);
        break;
    }
    
    if (disabled) {
      base.push(styles.textDisabled);
    }
    
    return base;
  };

  const getIconColor = () => {
    if (disabled) return Colors.gray400;
    switch (variant) {
      case 'primary':
      case 'danger':
        return Colors.white;
      default:
        return Colors.primary;
    }
  };

  const iconSize = size === 'small' ? 16 : size === 'large' ? 24 : 20;

  return (
    <TouchableOpacity 
      style={[getButtonStyle(), style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator 
          size="small" 
          color={variant === 'primary' || variant === 'danger' ? Colors.white : Colors.primary} 
        />
      ) : (
        <View style={styles.content}>
          {icon && iconPosition === 'left' && (
            <Ionicons name={icon} size={iconSize} color={getIconColor()} style={styles.iconLeft} />
          )}
          <Text style={getTextStyle()}>{title}</Text>
          {icon && iconPosition === 'right' && (
            <Ionicons name={icon} size={iconSize} color={getIconColor()} style={styles.iconRight} />
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BorderRadius.lg,
  },
  
  // Sizes
  button_small: {
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
    minHeight: 36,
  },
  button_medium: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    minHeight: 48,
  },
  button_large: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    minHeight: 56,
  },
  
  // Variants
  buttonPrimary: {
    backgroundColor: Colors.primary,
    ...Shadows.sm,
  },
  buttonSecondary: {
    backgroundColor: Colors.primaryMuted,
  },
  buttonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  buttonGhost: {
    backgroundColor: 'transparent',
  },
  buttonDanger: {
    backgroundColor: Colors.error,
    ...Shadows.sm,
  },
  
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonFullWidth: {
    width: '100%',
  },
  
  // Text styles
  text: {
    ...Typography.button,
    textAlign: 'center',
  },
  text_small: {
    fontSize: 14,
  },
  text_medium: {
    fontSize: 16,
  },
  text_large: {
    fontSize: 18,
  },
  textLight: {
    color: Colors.white,
  },
  textPrimary: {
    color: Colors.primary,
  },
  textDisabled: {
    color: Colors.gray400,
  },
  
  // Content layout
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconLeft: {
    marginRight: Spacing.xs,
  },
  iconRight: {
    marginLeft: Spacing.xs,
  },
});

export default Button;
