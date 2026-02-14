

export const COLORS = {
  primary: '#ccd88f', // Updated from web globals.css
  secondary: '#311807',
  accent: '#996E19',
  background: '#FFFAF0',
  card: '#ffffff',
  text: '#000000',
  muted: '#6b7280',
  border: '#e5e7eb',
  white: '#ffffff',
  danger: "red",
  appPrimary: '#FFB729' // Keeping original yellow as appPrimary just in case
};

export const FONT_SIZES = {
  small: 12,
  medium: 16,
  large: 20,
  title: 24,
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 20,
  xl: 32,
};

export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
};
export const Title = {
  fontSize: 14,
  fontWeight: 600,
}
export const Headtitle = {

  fontSize: 16,
  color: COLORS.secondary,
  fontFamily: 'Inter',
  fontWeight: 900,
}
export const container = {
  flex: 1,

  fontFamily: 'Inter',
  paddingHorizontal: SPACING.lg,
}
export const Auth_container = {
  flex: 1,


}
export const FONT_FAMILY = {
  regular: 'Inter',
  bold: 'Inter-Bold',
  // etc.
};
export const buttonPrimary = {
  backgroundColor: COLORS.primary,
  paddingVertical: SPACING.xs,
  paddingHorizontal: SPACING.sm,
  borderRadius: BORDER_RADIUS.md,

  alignItems: 'center',
  justifyContent: 'center',
  borderWidth: 1,
  borderColor: COLORS.secondary,
};
export const buttonText = {
  color: COLORS.secondary,
  fontSize: FONT_SIZES.medium,
  fontWeight: 600,
};

export const buttonSecondary = {
  backgroundColor: COLORS.secondary,
  paddingVertical: SPACING.xs,
  paddingHorizontal: SPACING.sm,
  borderRadius: BORDER_RADIUS.md,
  alignItems: 'center',
  justifyContent: 'center',
  borderWidth: 1,
  borderColor: COLORS.primary,
};
export const buttonSecondaryText = {
  color: COLORS.primary,
  fontSize: FONT_SIZES.medium,
  fontWeight: 600,
};