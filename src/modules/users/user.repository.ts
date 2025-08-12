import { Repository } from 'typeorm';
import AppDataSource from '../../core/db/data-source';
import { User } from './user.entity';

export class UserRepository {
  private repo: Repository<User> = AppDataSource.getRepository(User);

  findAll() {
    return this.repo.find();
  }

  findById(id: string) {
    return this.repo.findOne({ where: { id } });
  }

  findByEmail(email: string) {
    return this.repo.findOne({ where: { email } });
  }

  createAndSave(data: Pick<User, 'name' | 'email'>) {
    const user = this.repo.create(data);
    return this.repo.save(user);
  }
}