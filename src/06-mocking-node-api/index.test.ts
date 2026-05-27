jest.mock('path', () => {
  const originalModule = jest.requireActual<typeof import('path')>('path');

  return {
    ...originalModule,
    join: jest.fn(originalModule.join),
  };
});

jest.mock('fs', () => {
  const originalModule = jest.requireActual<typeof import('fs')>('fs');

  return {
    ...originalModule,
    existsSync: jest.fn(originalModule.existsSync),
  };
});

jest.mock('fs/promises', () => {
  const originalModule =
    jest.requireActual<typeof import('fs/promises')>('fs/promises');

  return {
    ...originalModule,
    readFile: jest.fn(originalModule.readFile),
  };
});

import * as fs from 'fs';
import * as fsPromises from 'fs/promises';
import * as path from 'path';
import { readFileAsynchronously, doStuffByTimeout, doStuffByInterval } from '.';

describe('doStuffByTimeout', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set timeout with provided callback and timeout', () => {
    jest.spyOn(global, 'setTimeout');

    const fn = jest.fn();
    const timeout = 123;

    doStuffByTimeout(fn, timeout);

    expect(setTimeout).toHaveBeenCalled();
    expect(setTimeout).toHaveBeenCalledTimes(1);
    expect(setTimeout).toHaveBeenLastCalledWith(fn, timeout);
  });

  test('should call callback only after timeout', () => {
    jest.spyOn(global, 'setTimeout');

    const fn = jest.fn();
    const timeout = 123;

    doStuffByTimeout(fn, timeout);

    expect(fn).not.toHaveBeenCalled();

    jest.advanceTimersByTime(timeout);

    expect(fn).toHaveBeenCalled();
    expect(fn).toHaveBeenCalledTimes(1);
  });
});

describe('doStuffByInterval', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set interval with provided callback and timeout', () => {
    jest.spyOn(global, 'setInterval');

    const fn = jest.fn();
    const timeout = 123;

    doStuffByInterval(fn, timeout);

    expect(setInterval).toHaveBeenCalled();
    expect(setInterval).toHaveBeenCalledTimes(1);
    expect(setInterval).toHaveBeenLastCalledWith(fn, timeout);
  });

  test('should call callback multiple times after multiple intervals', () => {
    jest.spyOn(global, 'setInterval');

    const fn = jest.fn();
    const timeout = 123;

    doStuffByInterval(fn, timeout);

    expect(fn).not.toHaveBeenCalled();

    for (let i = 1; i < 10; i++) {
      jest.advanceTimersByTime(timeout);

      expect(fn).toHaveBeenCalled();
      expect(fn).toHaveBeenCalledTimes(i);
    }
  });
});

describe('readFileAsynchronously', () => {
  test('should call join with pathToFile', async () => {
    const pathToFile = 'index.ts';

    await readFileAsynchronously(pathToFile);

    expect(path.join).toHaveBeenCalledWith(__dirname, pathToFile);
  });

  test('should return null if file does not exist', async () => {
    jest.spyOn(fs, 'existsSync').mockReturnValue(false);

    expect(await readFileAsynchronously('index.ts')).toBeNull();
  });

  test('should return file content if file exists', async () => {
    const fileContent = 'file content';

    jest.spyOn(fs, 'existsSync').mockReturnValue(true);
    jest
      .spyOn(fsPromises, 'readFile')
      .mockReturnValue(Promise.resolve(fileContent));

    expect(await readFileAsynchronously('index.ts')).toEqual(fileContent);
  });
});
