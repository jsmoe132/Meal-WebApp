// The cream, tan-bordered box used for every section. Change the look here once.
export default function Panel({ as: Tag = 'section', className = '', children, ...rest }) {
  return (
    <Tag className={`rounded-2xl border-2 border-tan bg-cream p-5 ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
