import '@nestjs/common';
export declare class NestApplication {
    protected readonly module: any;
    private readonly app;
    constructor(module: any);
    init(): Promise<void>;
    listen(port: number): Promise<void>;
}
