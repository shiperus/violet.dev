import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '../../keystatic.config';

const reader = createReader(process.cwd(), keystaticConfig);

export const getProfile     = () => reader.singletons.profile.readOrThrow();
export const getExperience  = () => reader.singletons.experience.readOrThrow();