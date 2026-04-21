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

function toggle(value) {
return !value;
}
test('toggles boolean value', () => {
// Arrange
const input = True;
// Act
const result = _toggle(value);
// Assert
expect(result).toBe(False);
});


