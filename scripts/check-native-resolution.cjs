/** 验证 RN 0.88 的 exports 入口在实际 HTYF Webpack 配置下仍可被解析。 */
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { createRequire } = require('node:module')
const root = path.resolve(__dirname, '..')
process.chdir(root)
process.env.TARO_ENV = 'htyf'
const requireFromApp = createRequire(path.join(root, 'package.json'))
const requireFromNative = createRequire(requireFromApp.resolve('react-native/package.json'))
async function main() {
  const { default: createConfig } = await import(pathToFileURL(path.join(root, 'webpack.config.mjs')).href)
  const config = await createConfig({ platform: 'ios' })
  const { ResolverFactory, CachedInputFileSystem } = requireFromApp('enhanced-resolve')
  const resolver = ResolverFactory.createResolver({ ...config.resolve, fileSystem: new CachedInputFileSystem(fs, 0), useSyncFileSystemCalls: true })
  const entries = ['react-native/asset-registry', 'react-native/react-private-interface', 'react-native/setup-env', 'react-native/unstable-internals-do-not-use', '@react-native/asset-utils']
  for (const name of entries) assert.equal(fs.realpathSync(resolver.resolveSync({}, root, name)), fs.realpathSync(requireFromNative.resolve(name)), name)
  console.log(`PASS: ${entries.length} RN exports resolve to the selected runtime`)
}
main().catch(error => { console.error(error); process.exitCode = 1 })
