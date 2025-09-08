const badgeStyle = ({ addComponents, theme, variants }: any) => {
  const badgeStyles = {
    '.badge': {
      // Base badge styles
      borderRadius: theme('borderRadius.full'),
      color: theme('colors.greyscale.6'),
      display: 'inline-block',
      fontFamily: theme('fontFamily.openSans'),
      fontSize: '12px',
      fontWeight: '400',
      padding: `${theme('spacing.1')} ${theme('spacing.2')}`,
      textAlign: 'center',

      // Primary badge styles
      '&.badge-blue': {
        backgroundColor: theme('colors.blue.1'),
        color: theme('colors.blue.7'),
      },

      '&.badge-red': {
        backgroundColor: theme('colors.red.1'),
        color: theme('colors.red.7'),
      },

      '&.badge-yellow': {
        backgroundColor: theme('colors.yellow.1'),
        color: theme('colors.yellow.7'),
      },

      '&.badge-green': {
        backgroundColor: theme('colors.green.1'),
        color: theme('colors.green.7'),
      },

      '&.badge-grey': {
        backgroundColor: theme('colors.greyscale.2'),
        color: theme('colors.greyscale.7'),
      },

      '&.badge-purple': {
        backgroundColor: theme('colors.purple.1'),
        color: theme('colors.purple.7'),
      },

      // Outline badge styles
      '&.badge-outline-blue': {
        color: theme('colors.blue.7'),
      },

      '&.badge-outline-red': {
        color: theme('colors.red.7'),
      },

      '&.badge-outline-yellow': {
        color: theme('colors.yellow.7'),
      },

      '&.badge-outline-green': {
        color: theme('colors.green.7'),
      },
    },
  }

  addComponents(badgeStyles, variants('badge'))
}

export default badgeStyle
