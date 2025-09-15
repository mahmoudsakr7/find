"use strict";

// Establishing variables
let current_shape = '';

let area_container = document.createElement('div');
let perimeter_container = document.createElement('div');
let measurements_container = document.createElement('div');

let square_btn = document.getElementById('square');
let rectangle_btn = document.getElementById('rectangle');
let triangle_btn = document.getElementById('triangle');
let circle_btn = document.getElementById('circle');

// Establishing text boxes as variables
let length = document.createElement('input');
let width = document.createElement('input');
let base = document.createElement('input');
let height = document.createElement('input');
let radius = document.createElement('input');

// Establishing labels as variables
let txt_length = document.createElement('label');
let txt_width = document.createElement('label');
let txt_base = document.createElement('label');
let txt_height = document.createElement('label');
let txt_radius = document.createElement('label');

let txt_area = document.createElement('label');
let txt_perimeter = document.createElement('label');

let result_area = document.createElement('input');
let result_perimeter = document.createElement('input');

// Text nodes for labels
let txt_l = document.createTextNode('Length:');
let txt_w = document.createTextNode('Width:');
let txt_b = document.createTextNode('Base:');
let txt_h = document.createTextNode('Height:');
let txt_r = document.createTextNode('Radius:');

let txt_a = document.createTextNode('Area =');
let txt_p = document.createTextNode('Perimeter =');

//===================================================================================================================
// Setting attributes for the text boxes
// type
length.setAttribute('type', 'number');
width.setAttribute('type', 'number');
radius.setAttribute('type', 'number');
base.setAttribute('type', 'number');
height.setAttribute('type', 'number');

result_area.setAttribute('type', 'number');
result_perimeter.setAttribute('type', 'number');

result_area.setAttribute('readonly', 'true');
result_perimeter.setAttribute('readonly', 'true');

// id
length.setAttribute('id', 'length');
width.setAttribute('id', 'width');
base.setAttribute('id', 'base');
height.setAttribute('id', 'height');
radius.setAttribute('id', 'radius');

// placeholder
length.setAttribute('placeholder', 'length');
width.setAttribute('placeholder', 'width');
base.setAttribute('placeholder', 'base');
height.setAttribute('placeholder', 'height');
radius.setAttribute('placeholder', 'radius');

// style
length.setAttribute('style', `
    box-shadow: whitesmoke 0px 0px 5px;
    border: 1px solid white;
    color: #05363d;
    font-size: 20px;
    background-color: white;
    border-radius:6px;
    width: 200px;
    height: 30px;
    margin:50px 0px 0px 600px`);

width.setAttribute('style', `
    box-shadow: whitesmoke 0px 0px 5px;
    border: 1px solid white;
    color: #05363d;
    font-size: 20px;
    background-color: white;
    border-radius:6px;
    width: 200px;
    height: 30px;
    margin:50px 0px 0px 600px`);

base.setAttribute('style', `
    box-shadow: whitesmoke 0px 0px 5px;
    border: 1px solid white;
    color: #05363d;
    font-size: 20px;
    background-color: white;
    border-radius:6px;
    width: 200px;
    height: 30px;
    margin:50px 0px 0px 600px`);

height.setAttribute('style', `
    box-shadow: whitesmoke 0px 0px 5px;
    border: 1px solid white;
    color: #05363d;
    font-size: 20px;
    background-color: white;
    border-radius:6px;
    width: 200px;
    height: 30px;
    margin:50px 0px 0px 600px`);

radius.setAttribute('style', `
    box-shadow: whitesmoke 0px 0px 5px;
    border: 1px solid white;
    color: #05363d;
    font-size: 20px;
    background-color: white;
    border-radius:6px;
    width: 200px;
    height: 30px;
    margin:50px 0px 0px 600px`);

result_area.setAttribute('style', `
    color: white;
    font-size: 20px;
    background-color: #05363d;
    border:0px solid #05363d;
    width: 200px;
    height: 30px;
    margin:0px 0px 0px 0px`);

result_perimeter.setAttribute('style', `
    color: white;
    font-size: 20px;
    background-color: #05363d;
    border:0px solid #05363d;
    width: 200px;
    height: 30px;
    margin:0px 0px 0px 0px`);

// Establishing style attributes for labels
txt_length.setAttribute('style', `color:white;
    font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
    font-size:20px;
    margin:0px -590px 0px 600px;`);

txt_width.setAttribute('style', `color:white;
    font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
    font-size:20px;
    margin:0px -585px 0px 600px;`);

txt_base.setAttribute('style', `color:white;
    font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
    font-size:20px;
    margin:0px -580px 0px 600px;`);

txt_height.setAttribute('style', `color:white;
    font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
    font-size:20px;
    margin:0px -590px 0px 600px;`);

txt_radius.setAttribute('style', `color:white;
    font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
    font-size:20px;
    margin:0px -590px 0px 600px;`);

txt_area.setAttribute('style', `color:white;
    font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
    font-size:20px;`);

txt_perimeter.setAttribute('style', `color:white;
    font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
    font-size:20px;`);

area_container.setAttribute('style', `margin:30px 0px 0px 650px; display:inline-flex`);
perimeter_container.setAttribute('style', `margin:30px 0px 0px 650px; display:inline-flex`);

//===================================================================================================================

// Appending text to labels
txt_length.appendChild(txt_l);
txt_width.appendChild(txt_w);
txt_base.appendChild(txt_b);
txt_height.appendChild(txt_h);
txt_radius.appendChild(txt_r);
txt_area.appendChild(txt_a);
txt_perimeter.appendChild(txt_p);

// Append input fields to container
function clear_results() {
    result_area.value = '';
    result_perimeter.value = '';
    length.value = '';
    width.value = '';
    base.value='';
    height.value='';
    radius.value='';
}

function removeEventListeners() {
    length.removeEventListener('keyup', square_result);
    length.removeEventListener('keyup', rectangle_result);
    width.removeEventListener('keyup', rectangle_result);
    base.removeEventListener('keyup', triangle_result);
    height.removeEventListener('keyup', triangle_result);
    radius.removeEventListener('keyup', circle_result);
}

function area_result() {
    area_container.appendChild(txt_area);
    area_container.appendChild(result_area);
    document.body.appendChild(area_container);
}

function perimeter_result() {
    perimeter_container.appendChild(txt_perimeter);
    perimeter_container.appendChild(result_perimeter);
    document.body.appendChild(perimeter_container);
}

function length_appeare() {
    measurements_container.appendChild(txt_length);
    measurements_container.appendChild(length);
    document.body.appendChild(measurements_container);
    area_result();
    perimeter_result();
}

function width_appeare() {
    measurements_container.appendChild(txt_width);
    measurements_container.appendChild(width);
    document.body.appendChild(measurements_container);
    area_result();
    perimeter_result();
}

function base_appeare() {
    measurements_container.appendChild(txt_base);
    measurements_container.appendChild(base);
    document.body.appendChild(measurements_container);
    area_result();
    perimeter_result();
}

function height_appeare() {
    measurements_container.appendChild(txt_height);
    measurements_container.appendChild(height);
    document.body.appendChild(measurements_container);
    area_result();
    perimeter_result();
}

function radius_appeare() {
    measurements_container.appendChild(txt_radius);
    measurements_container.appendChild(radius);
    document.body.appendChild(measurements_container);
    area_result();
    perimeter_result();
}

// Event handling for square
function square_measure() {
    clear_inputs();
    event.preventDefault();
    length_appeare();
    current_shape = 'square';
    clear_results();
    removeEventListeners();
    length.addEventListener('keyup', square_result);
}

function square_result() {
    if (current_shape == 'square') {
        result_area.value = length.value * length.value;
        result_perimeter.value = length.value * 4;
    }
}

// Event handling for rectangle
function rectangle_measure() {
    clear_inputs();
    event.preventDefault();
    length_appeare();
    width_appeare();
    current_shape = 'rectangle';
    clear_results();
    removeEventListeners();
    length.addEventListener('keyup', rectangle_result);
    width.addEventListener('keyup', rectangle_result);
}

function rectangle_result() {
    if (current_shape == 'rectangle') {
        result_area.value = length.value * width.value;
        result_perimeter.value = 2 * (parseFloat(length.value) + parseFloat(width.value));
    }
}

// Event handling for triangle
function triangle_measure() {
    clear_inputs();
    event.preventDefault();
    base_appeare();
    height_appeare();
    current_shape = 'triangle';
    clear_results();
    removeEventListeners();
    base.addEventListener('keyup', triangle_result);
    height.addEventListener('keyup', triangle_result);
}

function triangle_result() {
    if (current_shape == 'triangle') {
        result_area.value = 0.5 * base.value * height.value;
        // Assuming perimeter of a right-angled triangle for simplicity
        result_perimeter.value = parseFloat(base.value) + parseFloat(height.value) + Math.sqrt(base.value * base.value + height.value * height.value);
    }
}

// Event handling for circle
function circle_measure() {
    clear_inputs();
    event.preventDefault();
    radius_appeare();
    current_shape = 'circle';
    clear_results();
    removeEventListeners();
    radius.addEventListener('keyup', circle_result);
}

function circle_result() {
    if (current_shape == 'circle') {
        result_area.value = Math.PI * radius.value * radius.value;
        result_perimeter.value = 2 * Math.PI * radius.value;
    }
}

// Reset input fields
function clear_inputs() {
    measurements_container.innerHTML = '';
}

// Event listeners for shape buttons
square_btn.addEventListener('click', square_measure);
rectangle_btn.addEventListener('click', rectangle_measure);
triangle_btn.addEventListener('click', triangle_measure);
circle_btn.addEventListener('click', circle_measure);
