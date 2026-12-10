export interface RegistryFileItem {
  path: string
  target?: string
  type: string
  content: string
}

export interface RegistryItemPayload {
  name: string
  title: string
  type: string
  description: string
  dependencies: string[]
  usage?: string
  files: RegistryFileItem[]
}

export interface RegistryIndexPayload {
  name: string
  version: string
  totalItems: number
  items: Array<{
    name: string
    title: string
    category: string
    description: string
    dependencies: string[]
    endpoint: string
  }>
}

export interface EtherealConfig {
  $schema: string
  registryUrl: string
  componentsDir: string
  utilsDir: string
}

export interface ThemeManifestEntry {
  fileName: string
  name: string
  id: string
  themeId: string
  author: string
  likeCount: number
  tags: string[]
}
