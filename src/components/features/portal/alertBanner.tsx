interface AlertBannerProps {
  type: 'warning' | 'error'
  title: string
  description: string
  actionButton?: string
  onClickActionButton?: () => void
}

const AlertBanner = ({ type, title, description, actionButton, onClickActionButton }: AlertBannerProps) => {
  const getAlertStyles = () => {
    switch (type) {
      case 'warning':
        return {
          container: 'bg-orange-50 border border-orange-200',
          icon: 'bg-orange-500',
          title: 'text-orange-800',
          description: 'text-orange-700',
          button: 'text-orange-600 hover:text-orange-700',
        }
      case 'error':
        return {
          container: 'bg-red-50 border border-red-200',
          icon: 'bg-red-500',
          title: 'text-red-800',
          description: 'text-red-700',
          button: 'text-red-600 hover:text-red-700',
        }
      default:
        return {
          container: 'bg-blue-50 border border-blue-200',
          icon: 'bg-blue-500',
          title: 'text-blue-800',
          description: 'text-blue-700',
          button: 'text-blue-600 hover:text-blue-700',
        }
    }
  }

  const styles = getAlertStyles()

  return (
    <div className={`rounded-lg p-4 ${styles.container}`}>
      <div className='flex items-center justify-between'>
        <div className='flex items-start gap-3 flex-1'>
          <div className={`w-5 h-5 ${styles.icon} rounded-full flex items-center justify-center flex-shrink-0 mt-0.5`}>
            <span className='text-white text-xs font-bold'>!</span>
          </div>
          <div className='flex-1'>
            <h3 className={`font-medium mb-1 ${styles.title}`}>{title}</h3>
            <p className={`text-sm ${styles.description}`}>{description}</p>
          </div>
        </div>
        {actionButton && (
          <button className={`font-medium text-sm ${styles.button} flex-shrink-0 ml-4`} onClick={onClickActionButton}>
            {actionButton}
          </button>
        )}
      </div>
    </div>
  )
}

export default AlertBanner
