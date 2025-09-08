const BillingIcon = (props: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg width='16' height='17' viewBox='0 0 16 17' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <mask
        id='mask0_3758_37514'
        style={{
          maskType: 'alpha',
        }}
        maskUnits='userSpaceOnUse'
        x='0'
        y='0'
        width='16'
        height='17'
      >
        <mask
          id='mask1_3758_37514'
          style={{
            maskType: 'alpha',
          }}
          maskUnits='userSpaceOnUse'
          x='0'
          y='0'
          width='16'
          height='17'
        >
          <rect y='0.822266' width='16' height='16' fill='#D9D9D9' />
        </mask>
        <g mask='url(#mask1_3758_37514)'>
          <path
            d='M3.33333 14.8223C2.96667 14.8223 2.65278 14.6917 2.39167 14.4306C2.13056 14.1695 2 13.8556 2 13.4889V4.1556C2 3.78893 2.13056 3.47504 2.39167 3.21393C2.65278 2.95282 2.96667 2.82227 3.33333 2.82227H10.6667L14 6.1556V13.4889C14 13.8556 13.8694 14.1695 13.6083 14.4306C13.3472 14.6917 13.0333 14.8223 12.6667 14.8223H3.33333ZM3.33333 13.4889H12.6667V6.82227H10V4.1556H3.33333V13.4889ZM4.66667 12.1556H11.3333V10.8223H4.66667V12.1556ZM4.66667 6.82227H8V5.48893H4.66667V6.82227ZM4.66667 9.48893H11.3333V8.1556H4.66667V9.48893Z'
            fill='currentColor'
          />
        </g>
      </mask>
      <g mask='url(#mask0_3758_37514)'>
        <rect y='0.822266' width='16' height='16' fill='currentColor' />
      </g>
    </svg>
  )
}
export default BillingIcon
