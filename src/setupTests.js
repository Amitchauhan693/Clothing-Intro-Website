// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';
import { TextEncoder, TextDecoder } from 'util';

// react-router v7 expects TextEncoder/TextDecoder (present in browsers,
// missing in jsdom) — polyfill for tests only.
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

// jsdom does not implement scrolling; the app scrolls to top on route change.
window.scrollTo = () => {};
