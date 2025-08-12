
import { UserRepository } from './user.repository';

export class UserService {
  private repo = new UserRepository();

  list() {
    return this.repo.findAll();
  }

  async create(input: { name: string; email: string }) {
    const existing = await this.repo.findByEmail(input.email);
    if (existing) throw new Error('EMAIL_ALREADY_EXISTS');
    return this.repo.createAndSave(input);
  }
}