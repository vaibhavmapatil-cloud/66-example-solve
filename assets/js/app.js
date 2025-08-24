 var cl = console.log;
 // 1.How many characters are in the string "JavaScript"?
 str = "JavaScript";
 stR = str.length;
 document.getElementById('info-1').innerHTML=stR;
// cl("JavaScript".length);
 

 // What letter is at position 4 in "OpenAI"?
  str2 = "OpenAI";
 stR2 = str2.charAt(4);
 document.getElementById('info-2').innerHTML=stR2;
 cl(stR2);
 
 // Does "Hello world" begin with "Hello"?
  str3 = "Hello world";
 stR3 = str3.startsWith("Hello");
 document.getElementById('info-3').innerHTML=stR3;
 cl(stR3);
 
 // Convert the string "hello" entirely to uppercase letters. What is the result?
  str4 = "hello";
 stR4 = str4.toUpperCase();
 document.getElementById('info-4').innerHTML=stR4;
 
 // Remove any spaces before or after " Hello ". What remains?str4 = "hello";
 str5 = "hello";
 stR5 = str5.trim();
 document.getElementById('info-5').innerHTML=stR5;
 
 // Find the position of the first "a" in "banana". What is the index?str5 = "hello";
 str6 = "banana";
 stR6 = str6.indexOf("a");
 document.getElementById('info-6').innerHTML=stR6;
 
 
 // Check if "JavaScript" contains the word "Script". Is it true or false?
 str7 = "JavaScript";
 stR7 = str7.includes("Script");
 document.getElementById('info-7').innerHTML=stR7;
 
 
 // Repeat the word "repeat" three times in a row without spaces. What do you get?
 str8 = "repeat ";
 stR8 = str8.repeat(3);
 document.getElementById('info-8').innerHTML=stR8;
 
 
 // What letter is at the third position in "apple"?
 str9 = "apple ";
 stR9 = str9.charAt(2);
 document.getElementById('info-9').innerHTML=stR9;
 
 
 // Change all letters in "Bat" to lowercase. What is the output?
  str10 = "Bat";
 stR10 = str10.toLowerCase();
 document.getElementById('info-10').innerHTML=stR10;
 
 
 // Break "apple,banana,grape" into parts wherever there is a comma. What array do you get?
 str11 = "apple,banana,grape";
 stR11 = str11.split(",");
 document.getElementById('info-11').innerHTML=stR11;
 
 // Remove spaces from either end of " JavaScript " and then change all letters to lowercase.
 str12 = "JavaScript";
 stR12 = str12.toLowerCase();
 document.getElementById('info-12').innerHTML=stR12;
 
 

 // Find where "ss" first appears in "Mississippi". What is the position?
 str13 = "Mississippi";
 stR13 = str13.indexOf("ss");
 document.getElementById('info-13').innerHTML=stR13;
 
 // Extract letters from position 3 up to but not including position 6 in "Programming". Which
 // letters?
 str14 = "Programming";
 stR14 = str14.slice(3,6);
 document.getElementById('info-14').innerHTML=stR14;
 
 // Does "hello world" begin with "wor"? Answer true or false.
  str15 = "hello world";
 stR15 = str15.startsWith("wor");
 document.getElementById('info-15').innerHTML=stR15;
 
 // What is the last letter in "ChatGPT"?
 str16 = "ChatGPT";
 stR16 = str16.slice(-1);
 document.getElementById('info-16').innerHTML=stR16;
 
 // Replace "World" with "JavaScript""JavaScript" in "Hello World". What does the sentence become?
 str17 = "Hello World";
 stR17 = str17.replace ("World","JavaScript");
 document.getElementById('info-17').innerHTML=stR17;
 cl(stR17);
 
 // Add zeroes to the start of "12345" until the string is 8 characters long. What is the resulting
 // string?
 str18 = "12345";
 stR18 = str18.padStart(8,"0");
 document.getElementById('info-18').innerHTML=stR18;
 cl(stR18);
 
 // What is the numerical character code of the first letter in "javaScript is fun"?
 str19 = "javaScript is fun";
 stR19 = str19.charCodeAt(0);
 document.getElementById('info-19').innerHTML=stR19;
 cl(stR19);
 //logic kalal nahi
 
 // Extract the letters starting from position 1 up to position 3 in "OpenAI". Which letters?
 str20 = "OpenAI";
 stR20 = str20.slice(1,4);
 document.getElementById('info-20').innerHTML=stR20;
 
 // Split "Sun-Mon-Tue" at the dashes, then choose the second item in the list. What is it?
 str21 = "Sun-Mon-Tue";
 stR21 = str21.split("-");
 seconditem = stR21[1];
 document.getElementById('info-21').innerHTML=seconditem;
 
 // Count how many words there are in "Hello from the other side" when splitting by spaces. // How many?
 str22 = "Hello from the other side";
 stR22 = str22.split(" ");
 stRr22 =stR22.length;
 document.getElementById('info-22').innerHTML=stRr22;
 

 // Remove spaces before and after " test string " and measure how long the result is. What
 // length?
 str23 = " test string ";//13
 stR23 = str23.trim().length;
 document.getElementById('info-23').innerHTML=stR23;//11
 
 // Find the last position of the letter "a" in "banana". What is it?
 str24 = "banana";
 stR24 = str24.lastIndexOf("a");
 document.getElementById('info-24').innerHTML=stR24;
 
 // Does "abc123" include the exact substring "ABC"? Yes or no?
 str25 = "abc123";
 stR25 = str25.includes("ABC");
 document.getElementById('info-25').innerHTML=stR25;
 
 
// Extract the letters between position 2 and 4 in the string "abcdef". Which letters?
 str26 = "abcdef";
 stR26 = str26.slice(2,5);
 document.getElementById('info-26').innerHTML=stR26;
 
 // Change all spaces in "a b c" to underscores. What does the string become?
 str27 = "a b c";
 stR27 = str27.replace(/ /ig, "_");
 document.getElementById('info-27').innerHTML=stR27;
 
 // Change all letters in "Amazing!" to lowercase. What is the output?
 str28 = "Amazing!";
 stR28 = str28.toLowerCase();
 document.getElementById('info-28').innerHTML=stR28;
 
 // Break "foo|bar|baz" apart at the vertical bars. How many parts do you get?
 str29 = "foo|bar|baz";
 stR29 = str29.split("|").length;
 document.getElementById('info-29').innerHTML=stR29;
 
 // Join "Hello", " " and "World" together into one string. What is it?
 str30 = ["Hello", " ", "World"];
 stR30 = str30.join("");
 document.getElementById('info-30').innerHTML=stR30;
 cl(stR30);
 
 // Change "quick" to "slow" within the string "quick brown fox". What is the new string?
 str31 = "quick brown fox";
 stR31 = str31.replace("quick","slow");
 document.getElementById('info-31').innerHTML=stR31;
 cl(stR31);
 
 // Find how many times the letter "a" occurs in "abracadabra". How many times?
 str32 = "abracadabra";
 stR32 = str32.split("a").length-1;
 document.getElementById('info-32').innerHTML=stR32;

 // Add stars to "Cat" to increase its length to 5 characters total. What does it look like?
 str33 = "Cat";
 stR33 = str33.padEnd(5,"@");
 document.getElementById('info-33').innerHTML=stR33;
 
 // Count the total number of letters in "supercalifragilisticexpialidocious". What number?
 str34 = "supercalifragilisticexpialidocious";
 stR34 = str34.length;
 document.getElementById('info-34').innerHTML=stR34;
 cl();
 
 // Find the middle letter in "abcde". Which one?
 str35 = "abcde";
 stR35 = str35.charAt("2");
 document.getElementById('info-35').innerHTML=stR35;
 
 // Does "Mocha" end with "cha"? Answer true or false.
 str36 = "Mocha";
 stR36 = str36.endsWith("cha");
 document.getElementById('info-36').innerHTML=stR36;
 
 // Take the last two characters from "2021 1231". What are these?
  str37 = "2021 1231";
 stR37 = str37.slice(-2);
 document.getElementById('info-37').innerHTML=stR37;
 
 // What is the length of an empty string ""?
 str38 = "";
 stR38 = str38.length;
 document.getElementById('info-38').innerHTML=stR38;
 
 // Remove spaces only from the start of the string " spaced ". What remains?
 str38 = " spaced ";
 stR38 = str38.trimStart();
 document.getElementById('info-38').innerHTML=stR38;
 
 // In the string "appleapple", what letter is at position 3?
 str39 = "appleapple";
 stR39 = str39.charAt(4);
 document.getElementById('info-39').innerHTML=stR39;
 
 // Find how many "a" characters are in "abracadabra". Number?
 str40 = "abracadabra";
 stR40 = str40.split("a").length;
 document.getElementById('info-40').innerHTML=stR40;
 
 // Convert "Lörem Ïpsum" to a form that separates letters and accents. How might it look?
 str41 = "Lörem Ïpsum";
 stR41 = str41.normalize("NFD");
 document.getElementById('info-41').innerHTML=stR41;
 
 // Replace number sequences in "hello123bye" with a "#". What is the result?
 str42 = "hello123bye";
 stR42 = str42.replace("123","#");
 document.getElementById('info-42').innerHTML=stR42;
 
 // What is the code number for the emoji at the start of "
 // 😀
 // face"?
 str43 = "😀";
 stR43 = str43.padStart(0,"😀");
 document.getElementById('info-43').innerHTML=stR43;
 
 // Simplify "one two two three three three" by removing consecutive duplicate words. Result?
 str44 = "one two two three three three";
 stR44 = str44.padStart("one two two three three three","one two three");
 document.getElementById('info-44').innerHTML=stR44;
 
 // What is the length after trimming spaces and non-breaking spaces in " \u00A0Hi\u00A0 "?
 str45 = " \u00A0Hi\u00A0 ";
 stR45 = str45.trim().length ;//Hi
 document.getElementById('info-45').innerHTML=stR45;
 
 // Convert "Café" to English letters only by removing accents. Result?
 /* str46 = "Café";
 stR46 = str46.replace("",""). ;
 document.getElementById('info-46').innerHTML=stR46;
  */
 // Replace all forms of "the" with "a" in "The cat sat on the mat". Result?
 str47 = "he cat sat on the mat";
 stR47 = str47.replace("the","a");
 document.getElementById('info-47').innerHTML=stR47;
 
 // Separate "foo,bar,baz" at commas. What list results?
 str48 = "foo,bar,baz";
 stR48 = str48.split(",");
 document.getElementById('info-48').innerHTML=stR48;
 
 // Take the last 3 letters of "OpenAI". What are they?
 str49 = "OpenAI";
 stR49 = str49.slice(-3);
 document.getElementById('info-49').innerHTML=stR49;
 
 // Reverse the parts in "a-b-c-d" separated by dashes and join them with underscores.
 // Result?
 str50 = "a-b-c-d";
 stR50 = str50.replaceAll('-','_');
 document.getElementById('info-50').innerHTML=stR50;
 
 // Reverse the letters of "abba". What is the result?
 str51 = "abba";
 stR51 = str51.split().reverse().join();
 document.getElementById('info-51').innerHTML=stR51;
 
 // Remove commas from "12,345.67". What remains?
 str52 = "12,345.67";
 stR52 = str52.replaceAll(",","");
 document.getElementById('info-52').innerHTML=stR52;
 
 // Add 'x' characters to the start of " string " to reach a length of 12. What is the new string?
 str53 = " string ";
 stR53 = str53.padStart(12,"x");
 document.getElementById('info-53').innerHTML=stR53;
 
 // How many letters are in "Rocket" including the rocket emoji?
 str54 = "Rocket";
 stR54 = str54.padStart(0,"😀");
 document.getElementById('info-54').innerHTML=stR54;
 
 // Repeat the word "repeat" zero times. What is the output?
 str55 = "repeat";
 stR55 = str55.repeat(0);
 document.getElementById('info-55').innerHTML=stR55;
 
 // Replace all digits in "abc123" with stars. Result?
 str56 = "abc123";
 stR56 = str56.replace(/123/ig,"*");
 document.getElementById('info-56').innerHTML=stR56;
 cl(stR56);
 
 // Replace every "ba" substring in "foobarbaz" with "**". Result?
 str57 = "foobarbaz";
 stR57 = str57.replace(/ba/ig,"**");
 document.getElementById('info-57').innerHTML=stR57;
 cl(stR56);
 
 // Remove all uppercase letters from "UPPER lower". What remains?
 str58 = "UPPER lower";
 stR58 = str58.replace("UPPER","**");
 document.getElementById('info-58').innerHTML=stR58;
 
// Extract from "wisdom" starting at letter 3 up to the second last letter. What is the result?
str59 = "wisdom";
 stR59 = str59.slice(2,-1);
 document.getElementById('info-59').innerHTML=stR59;
 
 // Decide if a string contains emoji characters. Expected output: true or false depending on
 // input.
 // Standardize different representations of a stringʼs letters and accents consistently. Output:
 // normalized string.
 
 // Change "hello world" to capitalized words with smaller words in lowercase. Result:
 // Explain the difference when extracting parts of a string using negative numbers and how
 // they are treated. Result: Negative numbers count from the end in one case but are treated
 // as zero in another.
 // Remove all HTML tags like <p>, <b> from a string to keep text only. Output example: "Hello
 // world"
 // How do you make special characters safe for use in searching patterns? Output: the
 // characters preceded by escape marks.
 // Find all occurrences, even when they overlap, of "aba" in "ababa". Output: ["aba", "aba"]
 // Convert any string to an encoded form and then back to original. Output: e.g., base64
 // encoded and decoded forms.
 // Separate combined words in "camelCaseExample" into individual words. Output: ["camel",
 // "Case", "Example"]
 // Find and delete invisible or zero-width characters in strings like "Hello\u200BWorld". Output:
 // "HelloWorld"
 // Change letters like <, >, & into corresponding safe symbols for web pages. Example output:
 // "a < b & c > d"
 // Count how many times each letter appears in "hello". Output: {h:1, e:1, l:2, o:1
 // Make a phrase like "Crème brûlée" safe for URLs by removing accents and adding
 // hyphens. Output: "creme-brulee"
 // Compress repeated letters "aaabb" to show letter and count like "a3b2". Output: "a3b2"
 // Check if a sequence is properly encoded in UTF8. Output: true or false.
 // Mark specified words in a sentence by wrapping them with special tags. Example output:
 // "This JavaScriptcode rocks"
 // Change words for numbers like "two" into numeric forms "2". Output: "2"
 str76 = "two";
 stR76 = str76.replace("two",2);
 document.getElementById('info-60').innerHTML=stR76;
 
 // Replace all forms of "foo Foo FOO" ignoring case in a sentence. Output: sentence with all "foo"
 // variations replaced.
 str77 = "foo Foo FOO";
 stR77 = str77.replace(/foo/ig,"vaibhav");
 document.getElementById('info-61').innerHTML=stR77;
 // Rearrange letters randomly in "abcdef". Output example: "fbdcea"
 // Check if the string is in one Unicode form or another NFC vs NFD. Outputs: "NFC" or
 
 str78 = "hello";
 stR78 = str78.normalize();
 document.getElementById('info-63').innerHTML=stR78;
 
 // Remove spaces around text but keep any emoji intact like " 
// �
// �
 // smile ". Output: "
 // 😀
 // smile"
 str79 = " 😀 smile ";
 stR79 = str79.trim();
 document.getElementById('info-64').innerHTML=stR79;
 // Delete repeated words that appear next to each other in "word word test test word".
 // Output: "word test"
// Convert a sensitive phrase like "password" into a secret hash string. Output example:
 // hexadecimal hash.
 // Change "knight" into a code that represents how it sounds. Output: "K530"
 // Turn an object into a well-formatted JSON string. Output: JSON text with indentation.
 // Change all special space characters into normal spaces in "Hello\u00A0World". Output:
 // "Hello World"
 // Reverse the order of words in "hello world today" but keep each wordʼs letters in order.
 // Output: "today world hello"
 // Change all commas used as thousand separators in "1,234,567" to periods. Output:
 // "1.234.567"
 // Find and remove repeated consecutive words in "this is is a test test". Output: "this is a
 // test"
 // Write multiple lines displaying a personʼs name and age like