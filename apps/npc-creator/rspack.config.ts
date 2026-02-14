import { composePlugins, withNx, withReact } from '@nx/rspack';
import { withModuleFederation } from '@nx/rspack/module-federation';
import { withZephyr } from 'zephyr-rspack-plugin';
import baseConfig from './module-federation.config';

const config = {
  ...baseConfig,
};

const isProduction = process.env['NODE_ENV'] === 'production';

export default composePlugins(
  withNx(),
  withReact(),
  withModuleFederation(config, { dts: false }),
  ...(isProduction ? [withZephyr()] : [])
);
