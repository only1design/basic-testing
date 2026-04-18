import {
  getBankAccount,
  InsufficientFundsError,
  SynchronizationFailedError,
} from '.';

describe('BankAccount', () => {
  test('should create account with initial balance', () => {
    const bankAccount = getBankAccount(123);
    expect(bankAccount.getBalance()).toEqual(123);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    const bankAccount = getBankAccount(123);
    expect(() => bankAccount.withdraw(321)).toThrow(InsufficientFundsError);
  });

  test('should throw error when transferring more than balance', () => {
    const bankAccount1 = getBankAccount(123);
    const bankAccount2 = getBankAccount(123);
    expect(() => bankAccount1.transfer(321, bankAccount2)).toThrow();
  });

  test('should throw error when transferring to the same account', () => {
    const bankAccount = getBankAccount(123);
    expect(() => bankAccount.transfer(100, bankAccount)).toThrow();
  });

  test('should deposit money', () => {
    const bankAccount = getBankAccount(123);
    expect(bankAccount.deposit(100).getBalance()).toEqual(223);
  });

  test('should withdraw money', () => {
    const bankAccount = getBankAccount(123);
    expect(bankAccount.withdraw(23).getBalance()).toEqual(100);
  });

  test('should transfer money', () => {
    const bankAccount1 = getBankAccount(123);
    const bankAccount2 = getBankAccount(123);

    bankAccount1.transfer(123, bankAccount2);

    expect(bankAccount1.getBalance()).toEqual(0);
    expect(bankAccount2.getBalance()).toEqual(246);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    const bankAccount = getBankAccount(123);

    const balance = await bankAccount.fetchBalance();

    try {
      expect(typeof balance).toBe('number');
    } catch {
      expect(balance).toBeNull();
    }
  });

  test('should set new balance if fetchBalance returned number', async () => {
    const bankAccount = getBankAccount(123);
    const spy = jest.spyOn(bankAccount, 'fetchBalance');

    try {
      await bankAccount.synchronizeBalance();
      const balance = await spy.mock.results[0]!.value;
      expect(bankAccount.getBalance()).toBe(balance);
    } catch {
      expect(bankAccount.getBalance()).toBe(123);
    }
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    const bankAccount = getBankAccount(123);
    const spy = jest.spyOn(bankAccount, 'fetchBalance');

    try {
      await bankAccount.synchronizeBalance();
      const balance = await spy.mock.results[0]!.value;
      expect(balance).not.toBeNull();
    } catch (err) {
      expect(err).toBeInstanceOf(SynchronizationFailedError);
    }
  });
});
