import { existsSync, readFileSync } from 'fs';
import * as yaml from 'js-yaml';
import { join } from 'path';
import _ from 'lodash';

const YAML_COMMON_CONFIG_FILENAME = 'config.yml';
const configDirCandidates = [
  join(process.cwd(), 'config'),
  join(__dirname, '..', 'config'),
  join(__dirname, '..', '..', 'config'),
];
const configDir = configDirCandidates.find((dir) => existsSync(dir));

if (!configDir) {
  throw new Error(`未找到配置目录，已检查: ${configDirCandidates.join(', ')}`);
}

const configPath = join(configDir, YAML_COMMON_CONFIG_FILENAME);
const envPath = join(
  configDir,
  `config.${process.env.NODE_ENV || 'development'}.yml`,
);

function readYamlConfig(filePath: string): Record<string, unknown> {
  if (!existsSync(filePath)) {
    throw new Error(`配置文件不存在: ${filePath}`);
  }

  const loadedConfig = yaml.load(readFileSync(filePath, 'utf8'));
  return (loadedConfig ?? {}) as Record<string, unknown>;
}

const commonConfig = readYamlConfig(configPath);
const envConfig = readYamlConfig(envPath);

/** 使用函数导出是因为：ConfigModule又一个load方法 */
export default () => {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
  return _.merge(commonConfig, envConfig);
};
