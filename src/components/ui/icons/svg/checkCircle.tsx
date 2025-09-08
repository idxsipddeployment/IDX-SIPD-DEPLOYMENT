const CheckCircle = (props: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg width='21' height='20' viewBox='0 0 21 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <mask
        id='mask0_4129_102740'
        style={{ maskType: 'alpha' }}
        maskUnits='userSpaceOnUse'
        x='0'
        y='0'
        width='21'
        height='20'
      >
        <g clipPath='url(#clip0_4129_102740)'>
          <path
            d='M10.6224 1.66699C6.0224 1.66699 2.28906 5.40033 2.28906 10.0003C2.28906 14.6003 6.0224 18.3337 10.6224 18.3337C15.2224 18.3337 18.9557 14.6003 18.9557 10.0003C18.9557 5.40033 15.2224 1.66699 10.6224 1.66699ZM10.6224 16.667C6.9474 16.667 3.95573 13.6753 3.95573 10.0003C3.95573 6.32533 6.9474 3.33366 10.6224 3.33366C14.2974 3.33366 17.2891 6.32533 17.2891 10.0003C17.2891 13.6753 14.2974 16.667 10.6224 16.667ZM14.4474 6.31699L8.95573 11.8087L6.7974 9.65866L5.6224 10.8337L8.95573 14.167L15.6224 7.50033L14.4474 6.31699Z'
            fill='white'
          />
        </g>
      </mask>
      <g mask='url(#mask0_4129_102740)'>
        <rect x='0.625' width='20' height='20' fill='currentColor' />
      </g>
      <defs>
        <clipPath id='clip0_4129_102740'>
          <rect width='20' height='20' fill='white' transform='translate(0.625)' />
        </clipPath>
      </defs>
    </svg>
  )
}

export default CheckCircle
