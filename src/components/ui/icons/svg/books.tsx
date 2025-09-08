const Books = (props: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg width='16' height='17' viewBox='0 0 16 17' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <mask
        id='mask0_4279_93932'
        style={{ maskType: 'alpha' }}
        maskUnits='userSpaceOnUse'
        x='0'
        y='0'
        width='16'
        height='17'
      >
        <mask
          id='mask1_4279_93932'
          style={{ maskType: 'alpha' }}
          maskUnits='userSpaceOnUse'
          x='0'
          y='0'
          width='16'
          height='17'
        >
          <rect y='0.822266' width='16' height='16' fill='#D9D9D9' />
        </mask>
        <g mask='url(#mask1_4279_93932)'>
          <path
            d='M1.33203 14.1559V12.8226H14.6654V14.1559H1.33203ZM2.66536 11.4893V6.15592H3.9987V11.4893H2.66536ZM5.33203 11.4893V3.48926H6.66536V11.4893H5.33203ZM7.9987 11.4893V3.48926H9.33203V11.4893H7.9987ZM12.6654 11.4893L9.9987 6.82259L11.1654 6.15592L13.832 10.8226L12.6654 11.4893Z'
            fill='white'
          />
        </g>
      </mask>
      <g mask='url(#mask0_4279_93932)'>
        <rect y='0.822266' width='16' height='16' fill='currentColor' />
      </g>
    </svg>
  )
}

export default Books
