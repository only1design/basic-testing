import * as lodash from 'lodash';
import {
  getBankAccount,
  InsufficientFundsError,
  SynchronizationFailedError,
} from '.';

jest.mock('lodash', () => ({
  ...jest.requireActual('lodash'),
  random: jest.fn(jest.requireActual('lodash').random),
}));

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
    (lodash.random as jest.Mock).mockReturnValueOnce(42).mockReturnValueOnce(1);

    const balance = await bankAccount.fetchBalance();

    expect(typeof balance).toBe('number');
  });

  test('should set new balance if fetchBalance returned number', async () => {
    const balance = lodash.random(0, 100, false);

    const bankAccount = getBankAccount(123);
    jest.spyOn(bankAccount, 'fetchBalance').mockResolvedValue(balance);

    await bankAccount.synchronizeBalance();
    expect(bankAccount.getBalance()).toBe(balance);
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    const bankAccount = getBankAccount(123);
    jest.spyOn(bankAccount, 'fetchBalance').mockResolvedValue(null);

    await expect(
      async () => await bankAccount.synchronizeBalance(),
    ).rejects.toThrow(SynchronizationFailedError);
  });
});
