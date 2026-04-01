export default function Picture({
  folderName = '',
  fileName = '',
  alt = '',
  resolution = 'png',
  width = '',
  height = '',
}) {
  return (
    <picture>
      <source
        srcSet={`/images/${ folderName }/${ fileName }@2x.webp 2x, /images/${ folderName }/${ fileName }.webp 1x`}
        type="image/svg+xml"
      />
      <img
        src={`/images/${folderName}/${fileName}.${ resolution }`}
        alt={ alt }
        width={ width }
        height={ height }
        loading="eager"
        decoding="async"
      />
    </picture>
  )
}