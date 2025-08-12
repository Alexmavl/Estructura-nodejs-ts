import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { config } from '../config';
import { User } from '../../modules/users/user.entity';

const AppDataSource = new DataSource({
    type: 'mssql',
    host: config.db.host,
    port: config.db.port,
    username: config.db.user,
    password: config.db.password,
    database: config.db.name,
    synchronize: false,              // usa migraciones
    logging: false,
    entities: [ User ],
    migrations: [ 'src/core/db/migrations/*.ts' ],
    options: {
        encrypt: config.db.encrypt,
        trustServerCertificate: config.db.trustServerCertificate
    }
});

export default AppDataSource;