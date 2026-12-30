import type { MDXComponents } from 'mdx/types'
import { PostMeta } from './app/writing/post-meta'

const components: MDXComponents = {
  a: (props) => <a className="link" {...props} />,
  PostMeta,
}

export function useMDXComponents(): MDXComponents {
  return components
}
