function greet(name) {
return name || "Guest";
}
test('returns Guest when name is empty', () => {
// Arrange
const name = ("Sandra");
// Act
const result = greet(name);
// Assert
expect(result).toBe(Sandra);
});

function toggle(value) {
return !value;
}
test('toggles boolean value', () => {
// Arrange
const input = (true);
// Act
const result = toggle(value);
// Assert
expect(result).toBe(false);
});

function addItem(arr, item) {
arr.push(item);
return arr;
}
test('adds item to array', () => {
// Arrange
const arr = ([1,2,3]);
// Act
const result = addItem(arr, 4);
// Assert
expect(result).toEqual([1,2,3,4]);
});

function removeItem(arr, item) {
return arr.filter(i => i !== item);
}
test('removes item from array', () => {
// Arrange
const arr = ([1,2,3,4,5]);
// Act
const result = removeItem(arr,5);
// Assert
expect(result).toEqual([1,2,3,4]);
});

function isValidPassword(password) {
return password.length >= 6;
}
test('returns true for valid password length', () => {
// Arrange
const password = (123);
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(false);
});

// Individual test cases

// checking for password
// positive test case
function isValidPassword(password) {
return password.length > 6;
}
test ('returns true for valid password length', () => {
// Arrange
const password = ("sandra123");
// Act
const result = isValidPassword(password);
//Assert
expect(result).toBe(true);
});

// Boundary test case
function isValidPassword(password) {
return password.length = 6;
}
test('returns true for valid password length',() =>  {
// Arrange
const password = (123456);
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(true);
});
// Negative test case
function isValidPassword(password) {
return password.length >= 6;
}
test('returns true for valid password length',() =>  {
// Arrange
const password = (1234);
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(false);
});

// Edge test case
function isValidPassword(password) {
return password.length = 6;
}
test('returns false for valid password is empty',() =>  {
// Arrange
const password = ("");
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(false);
});
// positive test case
function isValidPassword(password) {
return password.length >= 8;
}
test('returns true for valid password length',() =>  {
// Arrange
const password = (Sandra123456);
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(true);
});

// checking sentences.

// Negative test case
function containsWord(sentence, word) {  
return sentence.includes(word); 
} 
test('return false when word is not present',() => {
// Arrange
const sentence = ("Sandra Twala");
const word = ("apple");
// Act
const result = containsWord(sentence, word);
// Assert
expect(result).toBe(false);
});
// positive test case
function containsWord(sentence, word) {  
return sentence.includes(word); 
} 
test('return false when word is not present',() => {
// Arrange
const sentence = ("Sandra Twala");
const word = ("Twala");
// Act
const result = containsWord(sentence, word);
// Assert
expect(result).toBe(true);
});

// Edge test case
function containsWord(sentence, word) {  
return sentence.includes(word); 
} 
test('return false when word is not present',() => {
// Arrange
const sentence = ("");
const word = ("apple");
// Act
const result = containsWord(sentence, word);
// Assert
expect(result).toBe(false);
});

// Boundary test case
function containsWord(sentence, word) {  
return sentence.includes(word); 
} 
test('return false when word is not present',() => {
// Arrange
const sentence = ("Sandra Twala");
const word = ("twala");
// Act
const result = containsWord(sentence, word);
// Assert
expect(result).toBe(false);
});
// positive test case
function containsWord(sentence, word) {  
return sentence.includes(word); 
} 
test('return false when word is not present',() => {
// Arrange
const sentence = ("Sandra Twala");
const word = ("apple");
// Act
const result = containsWord(sentence, word);
// Assert
expect(result).toBe();
});

// checking addItem
// Edge test case

function addItem(arr, item) { 
 arr.push(item); 
 return arr; 
} 
test('adds item to array',() => {
// Arrange
const arr = ([2,4,6,8]);
// Act
const result = addItem(arr, 10);
// Assert
expect(result).toEqual([2,4,6,8,10]);
});

// Negative test case
function addItem(arr, item) { 
 arr.push(item); 
 return arr; 
} 
test('adds item to array',() => {
// Arrange
const arr = ([2,4,6,]);
// Act
const result = addItem(arr, 7);
// Assert
expect(result).toEqual([2,4,6,7]);
});

// positive test case
function addItem(arr, item) { 
 arr.push(item); 
 return arr; 
} 
test('adds item to array',() => {
// Arrange
const arr = ([3,6,9,12]);
const item = 15;
// Act
const result = addItem(arr, item);
// Assert
expect(result).toEqual([3,6,9,12,15]);
});

// Boundary test case
function addItem(arr, item) { 
 arr.push(item); 
 return arr; 
} 
test('adds item to array',() => {
// Arrange
const arr = ([]);
const item = "banana"
// Act
const result = addItem(arr, item);
// Assert
expect(result).toEqual(["banana"]);
});

// Boundary test case
function addItem(arr, item) { 
 arr.push(item); 
 return arr; 
} 
test('adds item to array',() => {
// Arrange
const arr = ([2,4,6,8]);
const item = "apple"
// Act
const result = addItem(arr, item);
// Assert
expect(result).toEqual([2,4,6,8,"apple"]);
});