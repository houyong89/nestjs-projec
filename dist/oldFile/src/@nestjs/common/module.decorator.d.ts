import 'reflect-metadata';
interface ModuleMetadata {
    controllers: Function[];
}
export declare function Module(metadata: ModuleMetadata): ClassDecorator;
export {};
