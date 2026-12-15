(function () {
    'use strict';

    function shadeColor(color, percent) {

        var R = parseInt(color.substring(1, 3), 16);
        var G = parseInt(color.substring(3, 5), 16);
        var B = parseInt(color.substring(5, 7), 16);

        R = parseInt(R * (100 + percent) / 100);
        G = parseInt(G * (100 + percent) / 100);
        B = parseInt(B * (100 + percent) / 100);

        R = (R < 255) ? R : 255;
        G = (G < 255) ? G : 255;
        B = (B < 255) ? B : 255;

        R = Math.round(R)
        G = Math.round(G)
        B = Math.round(B)

        var RR = ((R.toString(16).length == 1) ? "0" + R.toString(16) : R.toString(16));
        var GG = ((G.toString(16).length == 1) ? "0" + G.toString(16) : G.toString(16));
        var BB = ((B.toString(16).length == 1) ? "0" + B.toString(16) : B.toString(16));

        return "#" + RR + GG + BB;
    }

    //Continue button selector
    /*document.querySelector('[aria-label="Continue   Trigger this button to go to the next slide"]')*/

    //const PROD_URL = 'https://192.168.1.8:81/api';
    const PROD_URL = 'https://localhost:44334/api';
    const TEST_URL = 'https://localhost:44334/api';
    const COLOR_OF_GET = "#1e90ff"; //dodgerblue
    const COLOR_OF_POST = "#32cd32"; //limegreen
    const COLOR_OF_PUT = "#ff8c00"; //darkorange
    const COLOR_OF_GET_PRESSED = "#115ba2";
    const ICON_TRASH = '<svg xmlns="http://www.w3.org/2000/svg" height="16" width="20" viewBox="0 0 448 512"><!--!Font Awesome Free 6.5.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#ffffff" d="M135.2 17.7L128 32H32C14.3 32 0 46.3 0 64S14.3 96 32 96H416c17.7 0 32-14.3 32-32s-14.3-32-32-32H320l-7.2-14.3C307.4 6.8 296.3 0 284.2 0H163.8c-12.1 0-23.2 6.8-28.6 17.7zM416 128H32L53.2 467c1.6 25.3 22.6 45 47.9 45H346.9c25.3 0 46.3-19.7 47.9-45L416 128z"/></svg>';
    const ICON_TRASH_AUTO = '<svg xmlns="http://www.w3.org/2000/svg" height="16" width="20" viewBox="0 0 448 512"><!--!Font Awesome Free 6.5.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path id="icon-trash-auto-path" fill="#ffffff4d" d="M135.2 17.7L128 32H32C14.3 32 0 46.3 0 64S14.3 96 32 96H416c17.7 0 32-14.3 32-32s-14.3-32-32-32H320l-7.2-14.3C307.4 6.8 296.3 0 284.2 0H163.8c-12.1 0-23.2 6.8-28.6 17.7zM416 128H32L53.2 467c1.6 25.3 22.6 45 47.9 45H346.9c25.3 0 46.3-19.7 47.9-45L416 128z"/></svg>';
    const ICON_CODE = '<svg xmlns="http://www.w3.org/2000/svg" height="16" width="20" viewBox="0 0 640 512"><!--!Font Awesome Free 6.5.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#ffffff" d="M392.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm80.6 120.1c-12.5 12.5-12.5 32.8 0 45.3L562.7 256l-89.4 89.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l112-112c12.5-12.5 12.5-32.8 0-45.3l-112-112c-12.5-12.5-32.8-12.5-45.3 0zm-306.7 0c-12.5-12.5-32.8-12.5-45.3 0l-112 112c-12.5 12.5-12.5 32.8 0 45.3l112 112c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256l89.4-89.4c12.5-12.5 12.5-32.8 0-45.3z"/></svg>';
    const ICON_UPLOAD = '<svg xmlns="http://www.w3.org/2000/svg" height="16" width="20" viewBox="0 0 512 512"><!--!Font Awesome Free 6.5.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#ffffff" d="M288 32c0-17.7-14.3-32-32-32s-32 14.3-32 32V274.7l-73.4-73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l128 128c12.5 12.5 32.8 12.5 45.3 0l128-128c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L288 274.7V32zM64 352c-35.3 0-64 28.7-64 64v32c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V416c0-35.3-28.7-64-64-64H346.5l-45.3 45.3c-25 25-65.5 25-90.5 0L165.5 352H64zm368 56a24 24 0 1 1 0 48 24 24 0 1 1 0-48z"/></svg>';
    const ICON_DOWNLOAD = '<svg xmlns="http://www.w3.org/2000/svg" height="16" width="20" viewBox="0 0 512 512"><!--!Font Awesome Free 6.5.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#ffffff" d="M288 109.3V352c0 17.7-14.3 32-32 32s-32-14.3-32-32V109.3l-73.4 73.4c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l128-128c12.5-12.5 32.8-12.5 45.3 0l128 128c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L288 109.3zM64 352H192c0 35.3 28.7 64 64 64s64-28.7 64-64H448c35.3 0 64 28.7 64 64v32c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V416c0-35.3 28.7-64 64-64zM432 456a24 24 0 1 0 0-48 24 24 0 1 0 0 48z"/></svg>';
    const ICON_EYE_SEE = '<svg xmlns="http://www.w3.org/2000/svg" height="16" width="20" viewBox="0 0 576 512"><!--!Font Awesome Free 6.5.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path id="icon_eye_see_path" fill="#ffffff" d="M288 32c-80.8 0-145.5 36.8-192.6 80.6C48.6 156 17.3 208 2.5 243.7c-3.3 7.9-3.3 16.7 0 24.6C17.3 304 48.6 356 95.4 399.4C142.5 443.2 207.2 480 288 480s145.5-36.8 192.6-80.6c46.8-43.5 78.1-95.4 93-131.1c3.3-7.9 3.3-16.7 0-24.6c-14.9-35.7-46.2-87.7-93-131.1C433.5 68.8 368.8 32 288 32zM144 256a144 144 0 1 1 288 0 144 144 0 1 1 -288 0zm144-64c0 35.3-28.7 64-64 64c-7.1 0-13.9-1.2-20.3-3.3c-5.5-1.8-11.9 1.6-11.7 7.4c.3 6.9 1.3 13.8 3.2 20.7c13.7 51.2 66.4 81.6 117.6 67.9s81.6-66.4 67.9-117.6c-11.1-41.5-47.8-69.4-88.6-71.1c-5.8-.2-9.2 6.1-7.4 11.7c2.1 6.4 3.3 13.2 3.3 20.3z"/></svg>';
    const ICON_EYE_HIDE = '<svg xmlns="http://www.w3.org/2000/svg" height="16" width="20" viewBox="0 0 640 512"><!--!Font Awesome Free 6.5.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path id="icon_eye_hide_path" fill="#ffffff" d="M38.8 5.1C28.4-3.1 13.3-1.2 5.1 9.2S-1.2 34.7 9.2 42.9l592 464c10.4 8.2 25.5 6.3 33.7-4.1s6.3-25.5-4.1-33.7L525.6 386.7c39.6-40.6 66.4-86.1 79.9-118.4c3.3-7.9 3.3-16.7 0-24.6c-14.9-35.7-46.2-87.7-93-131.1C465.5 68.8 400.8 32 320 32c-68.2 0-125 26.3-169.3 60.8L38.8 5.1zM223.1 149.5C248.6 126.2 282.7 112 320 112c79.5 0 144 64.5 144 144c0 24.9-6.3 48.3-17.4 68.7L408 294.5c8.4-19.3 10.6-41.4 4.8-63.3c-11.1-41.5-47.8-69.4-88.6-71.1c-5.8-.2-9.2 6.1-7.4 11.7c2.1 6.4 3.3 13.2 3.3 20.3c0 10.2-2.4 19.8-6.6 28.3l-90.3-70.8zM373 389.9c-16.4 6.5-34.3 10.1-53 10.1c-79.5 0-144-64.5-144-144c0-6.9 .5-13.6 1.4-20.2L83.1 161.5C60.3 191.2 44 220.8 34.5 243.7c-3.3 7.9-3.3 16.7 0 24.6c14.9 35.7 46.2 87.7 93 131.1C174.5 443.2 239.2 480 320 480c47.8 0 89.9-12.9 126.2-32.5L373 389.9z"/></svg>';
    const ICON_WINDOW_MAXIMIZE = '<svg xmlns="http://www.w3.org/2000/svg" height="16" width="20" viewBox="0 0 512 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#ffffff" d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zM96 96l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L96 160c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>';
    const ICON_WINDOW_MINIMIZE = '<svg xmlns="http://www.w3.org/2000/svg" height="16" width="20" viewBox="0 0 512 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#ffffff" d="M32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l448 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416z"/></svg>';
    const ICON_BUG = '<svg xmlns="http://www.w3.org/2000/svg" height="16" width="20" viewBox="0 0 512 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#ffffff" d="M256 0c53 0 96 43 96 96l0 3.6c0 15.7-12.7 28.4-28.4 28.4l-135.1 0c-15.7 0-28.4-12.7-28.4-28.4l0-3.6c0-53 43-96 96-96zM41.4 105.4c12.5-12.5 32.8-12.5 45.3 0l64 64c.7 .7 1.3 1.4 1.9 2.1c14.2-7.3 30.4-11.4 47.5-11.4l112 0c17.1 0 33.2 4.1 47.5 11.4c.6-.7 1.2-1.4 1.9-2.1l64-64c12.5-12.5 32.8-12.5 45.3 0s12.5 32.8 0 45.3l-64 64c-.7 .7-1.4 1.3-2.1 1.9c6.2 12 10.1 25.3 11.1 39.5l64.3 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c0 24.6-5.5 47.8-15.4 68.6c2.2 1.3 4.2 2.9 6 4.8l64 64c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-63.1-63.1c-24.5 21.8-55.8 36.2-90.3 39.6L272 240c0-8.8-7.2-16-16-16s-16 7.2-16 16l0 239.2c-34.5-3.4-65.8-17.8-90.3-39.6L86.6 502.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l64-64c1.9-1.9 3.9-3.4 6-4.8C101.5 367.8 96 344.6 96 320l-64 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64.3 0c1.1-14.1 5-27.5 11.1-39.5c-.7-.6-1.4-1.2-2.1-1.9l-64-64c-12.5-12.5-12.5-32.8 0-45.3z"/></svg>';
    const ICON_BUG_SLASH = '<svg xmlns="http://www.w3.org/2000/svg" height="16" width="20" viewBox="0 0 640 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#ffffff" d="M38.8 5.1C28.4-3.1 13.3-1.2 5.1 9.2S-1.2 34.7 9.2 42.9l592 464c10.4 8.2 25.5 6.3 33.7-4.1s6.3-25.5-4.1-33.7L477.4 348.9c1.7-9.4 2.6-19 2.6-28.9l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64.3 0c-1.1-14.1-5-27.5-11.1-39.5c.7-.6 1.4-1.2 2.1-1.9l64-64c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-64 64c-.7 .7-1.3 1.4-1.9 2.1C409.2 164.1 393.1 160 376 160l-112 0c-8.3 0-16.3 1-24 2.8L38.8 5.1zM320 0c-53 0-96 43-96 96l0 3.6c0 15.7 12.7 28.4 28.4 28.4l135.1 0c15.7 0 28.4-12.7 28.4-28.4l0-3.6c0-53-43-96-96-96zM160.3 256L96 256c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c0 24.6 5.5 47.8 15.4 68.6c-2.2 1.3-4.2 2.9-6 4.8l-64 64c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l63.1-63.1c24.5 21.8 55.8 36.2 90.3 39.6l0-143.7L166.7 227.3c-3.4 9-5.6 18.7-6.4 28.7zM336 479.2c36.6-3.6 69.7-19.6 94.8-43.8L336 360.7l0 118.5z"/></svg>';
    const ICON_KEYBOARD = '<svg xmlns="http://www.w3.org/2000/svg" height="16" width="20" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#ffffff" d="M64 112c-8.8 0-16 7.2-16 16l0 256c0 8.8 7.2 16 16 16l448 0c8.8 0 16-7.2 16-16l0-256c0-8.8-7.2-16-16-16L64 112zM0 128C0 92.7 28.7 64 64 64l448 0c35.3 0 64 28.7 64 64l0 256c0 35.3-28.7 64-64 64L64 448c-35.3 0-64-28.7-64-64L0 128zM176 320l224 0c8.8 0 16 7.2 16 16l0 16c0 8.8-7.2 16-16 16l-224 0c-8.8 0-16-7.2-16-16l0-16c0-8.8 7.2-16 16-16zm-72-72c0-8.8 7.2-16 16-16l16 0c8.8 0 16 7.2 16 16l0 16c0 8.8-7.2 16-16 16l-16 0c-8.8 0-16-7.2-16-16l0-16zm16-96l16 0c8.8 0 16 7.2 16 16l0 16c0 8.8-7.2 16-16 16l-16 0c-8.8 0-16-7.2-16-16l0-16c0-8.8 7.2-16 16-16zm64 96c0-8.8 7.2-16 16-16l16 0c8.8 0 16 7.2 16 16l0 16c0 8.8-7.2 16-16 16l-16 0c-8.8 0-16-7.2-16-16l0-16zm16-96l16 0c8.8 0 16 7.2 16 16l0 16c0 8.8-7.2 16-16 16l-16 0c-8.8 0-16-7.2-16-16l0-16c0-8.8 7.2-16 16-16zm64 96c0-8.8 7.2-16 16-16l16 0c8.8 0 16 7.2 16 16l0 16c0 8.8-7.2 16-16 16l-16 0c-8.8 0-16-7.2-16-16l0-16zm16-96l16 0c8.8 0 16 7.2 16 16l0 16c0 8.8-7.2 16-16 16l-16 0c-8.8 0-16-7.2-16-16l0-16c0-8.8 7.2-16 16-16zm64 96c0-8.8 7.2-16 16-16l16 0c8.8 0 16 7.2 16 16l0 16c0 8.8-7.2 16-16 16l-16 0c-8.8 0-16-7.2-16-16l0-16zm16-96l16 0c8.8 0 16 7.2 16 16l0 16c0 8.8-7.2 16-16 16l-16 0c-8.8 0-16-7.2-16-16l0-16c0-8.8 7.2-16 16-16zm64 96c0-8.8 7.2-16 16-16l16 0c8.8 0 16 7.2 16 16l0 16c0 8.8-7.2 16-16 16l-16 0c-8.8 0-16-7.2-16-16l0-16zm16-96l16 0c8.8 0 16 7.2 16 16l0 16c0 8.8-7.2 16-16 16l-16 0c-8.8 0-16-7.2-16-16l0-16c0-8.8 7.2-16 16-16z"/></svg>';
    const ICON_ROBOT = '<svg xmlns="http://www.w3.org/2000/svg" height="16" width="20" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path id="icon-robot-path" fill="#ffffff4d" d="M352 64C352 46.3 337.7 32 320 32C302.3 32 288 46.3 288 64L288 128L192 128C139 128 96 171 96 224L96 448C96 501 139 544 192 544L448 544C501 544 544 501 544 448L544 224C544 171 501 128 448 128L352 128L352 64zM160 432C160 418.7 170.7 408 184 408L216 408C229.3 408 240 418.7 240 432C240 445.3 229.3 456 216 456L184 456C170.7 456 160 445.3 160 432zM280 432C280 418.7 290.7 408 304 408L336 408C349.3 408 360 418.7 360 432C360 445.3 349.3 456 336 456L304 456C290.7 456 280 445.3 280 432zM400 432C400 418.7 410.7 408 424 408L456 408C469.3 408 480 418.7 480 432C480 445.3 469.3 456 456 456L424 456C410.7 456 400 445.3 400 432zM224 240C250.5 240 272 261.5 272 288C272 314.5 250.5 336 224 336C197.5 336 176 314.5 176 288C176 261.5 197.5 240 224 240zM368 288C368 261.5 389.5 240 416 240C442.5 240 464 261.5 464 288C464 314.5 442.5 336 416 336C389.5 336 368 314.5 368 288zM64 288C64 270.3 49.7 256 32 256C14.3 256 0 270.3 0 288L0 384C0 401.7 14.3 416 32 416C49.7 416 64 401.7 64 384L64 288zM608 256C590.3 256 576 270.3 576 288L576 384C576 401.7 590.3 416 608 416C625.7 416 640 401.7 640 384L640 288C640 270.3 625.7 256 608 256z"/></svg>';

    let url = PROD_URL;



    GM_addStyle(`

        #container-div {
            position: absolute;
            top: 0;
            left: 0;
            z-index: 99999;
            background: #000c;
            color: white;
            width: calc(100vw - 16px);
            display: flex;
            font-family: 'roboto', 'consolas';
            padding: 8px;
        }

        .height-100 {
            height: 100px;
        }

        .height-150 {
            height: 150px;
        }

        #data-input {
            width: 50vw;
            border-radius: 4px;
        }

        #log-div {
            display: flex;
            flex-direction: column;
            overflow-y: overlay;
            flex: 1;
            align-items: start;
            background: #0006;
            padding: 8px;
            scrollbar-width: none;
            font-size: small;
        }

        #log-div::-webkit-scrollbar {
            display: none;
        }

        .secondary-btn {
            border: 1px solid gray;
            font-size: 16px;
            font-family: 'roboto', 'consolas';
            padding: 4px;
            color: white;
            background: dimgray;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 4px;
            height: 28px;
        }

        .secondary-btn:hover {
            filter: brightness(105%);
        }

        .secondary-btn:active {
            filter: brightness(115%);
        }

        .title {
            font-size: 12px;
            color: darkgray;
            display: flex;
            justify-content: center;
            margin-bottom: 2px;
        }

        .title .dash {
            flex: 1;
            border-top: 1px dotted darkgray;
        }

        .title .dash.dash-left {
            border-left: 1px dotted darkgray;
            margin: 8px 2px 2px 8px;
        }

        .title .dash.dash-right {
            border-right: 1px dotted darkgray;
            margin: 8px 8px 2px 2px;
        }

        .d-flex {
            display: flex;
        }

        .mx-8 {
            margin-left: 8px;
            margin-right: 8px;
        }

        .gap-8 {
            gap: 8px;
        }

        .gap-12 {
            gap: 12px;
        }

        .flex-column {
            flex-direction: column;
        }

        .border-left {
            border-top-left-radius: 4px;
            border-bottom-left-radius: 4px;
        }

        .border-right {
            border-top-right-radius: 4px;
            border-bottom-right-radius: 4px;
        }

        .border-left-none {
            border-left: 0;
        }

        #btn-get-question, #btn-get-info, #btn-auto-clear {
            background: ${COLOR_OF_GET};
            border-color: ${COLOR_OF_GET};
        }

        #btn-auto-clear.pressed {
            box-shadow: inset 0px 0px 5px 1px ${COLOR_OF_GET_PRESSED};
        }

        #btn-post-question, #btn-extract-questions {
            background: ${COLOR_OF_POST};
            border-color: ${COLOR_OF_POST};
        }
        
        #btn-put-question {
            background: ${COLOR_OF_PUT};
            border-color: ${COLOR_OF_PUT};
        }

        #sticky-buttons {
            position: absolute;
            top: 8px;
            right: 8px;
            z-index: 99999;
            gap: 4px;
        }

        .highlight {
            position: absolute;
            width: 100vw;
            left: 0;
            pointer-events: none;
            background: #00ff0040;
        }

        #btn-auto-mode {
            margin-right: 2px;
        }

        #btn-auto-mode.pressed {
            box-shadow: inset 0px 0px 5px 1px dimgray;
            background: transparent;
        }

        #modal-wrapper {
            position: absolute;
            left: 0;
            top: 0;
            height: 100vh;
            width: 100vw;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        #modal {
            height: 80vh;
            width: 80vw;
            background: white;
            border-radius: 8px;
            padding: 8px;
            border: 2px solid lightgray;
            z-index: 99999;
        }

        #modal button {
            display: inline-block;
            margin-bottom: 4px;
        }

        .d-none {
            display: none !important;
        }

        @keyframes robot-pulse {
            0%, 100% {
                filter: drop-shadow(0 0 0px rgba(0, 255, 0, 0));
            }
            50% {
                filter: drop-shadow(0 0 5px rgba(0, 255, 0, 0.9));
            }
        }

        #btn-auto-mode.pulse>svg {
            animation: robot-pulse 0.5s ease-in-out;
        }
    `);

    document.getElementsByTagName('body')[0].insertAdjacentHTML('beforeend', `
        <div id="container-div" class="height-100">
            <textarea type="text" id="data-input" rows="4" spellcheck="false"></textarea>
            <div class="d-flex flex-column gap-8 mx-8">
                <div class="d-flex gap-8">
                    <div>
                        <div class="title">
                            <div class="dash dash-left"></div>
                            All
                            <div class="dash dash-right"></div>
                        </div>
                        <div class="d-flex">
                            <button class="secondary-btn border-left border-right" id="btn-auto-mode" style="color: #ffffff4d">
                                <input type="checkbox" id="auto-mode-checkbox" hidden />
                                ${ICON_ROBOT}
                                Automatic
                            </button>
                            <button class="secondary-btn border-left border-right" id="btn-clear">
                                ${ICON_TRASH}
                                Clear
                            </button>
                        </div>
                    </div>
                    <div>
                        <div class="title">
                            <div class="dash dash-left"></div>
                            Question
                            <div class="dash dash-right"></div>
                        </div>
                        <div class="d-flex">
                            <button class="secondary-btn border-left" id="btn-extract-question">
                                ${ICON_CODE}
                            </button>
                            <button class="secondary-btn border-left-none" id="btn-set-q-__">
                                "__"
                            </button>
                            <button class="secondary-btn border-left-none" id="btn-set-q-which">
                                "Whi"
                            </button>
                            <button class="secondary-btn border-right border-left-none" id="btn-set-q-what-is">
                                "Wha"
                            </button>
                        </div>
                    </div>
                    <div>
                        <div class="title">
                            <div class="dash dash-left"></div>
                            Answer
                            <div class="dash dash-right"></div>
                        </div>
                        <div class="d-flex">
                            <button class="secondary-btn border-left" id="btn-extract-answer">
                                ${ICON_CODE}
                            </button>
                            <button class="secondary-btn border-left-none" id="btn-set-a-true">"T"</button>
                            <button class="secondary-btn border-right border-left-none" id="btn-set-a-false">"F"</button>
                        </div>
                    </div>
                </div>
                <div class="d-flex gap-8">
                    <div>
                        <div class="title">
                            <div class="dash dash-left"></div>
                            API
                            <div class="dash dash-right"></div>
                            </div>
                        <div class="d-flex">
                            <button class="secondary-btn border-left" id="btn-auto-clear">
                                <input type="checkbox" id="auto-clear-checkbox" hidden />
                                ${ICON_TRASH_AUTO}
                            </button>
                            <button class="secondary-btn" id="btn-get-question">
                                ${ICON_UPLOAD}
                                <span id="url-text">${url}<span>
                            </button>
                            <button class="secondary-btn" id="btn-post-question">
                                ${ICON_DOWNLOAD}
                            </button>
                            <button class="secondary-btn border-right" id="btn-put-question">
                                ${ICON_DOWNLOAD}
                            </button>
                        </div>
                    </div>
                </div>
                <div class="d-flex gap-8 d-none" id="settings-container">
                    <div>
                        <div class="title">
                            <div class="dash dash-left"></div>
                            Url
                            <div class="dash dash-right"></div>
                        </div>
                        <div class="d-flex">
                            <button class="secondary-btn border-left" id="btn-set-url-prod">PROD</button>
                            <button class="secondary-btn border-left-none" id="btn-set-url-test">TEST</button>
                            <button class="secondary-btn border-right border-left-none" id="btn-set-url-custom">${ICON_KEYBOARD}</button>
                        </div>
                    </div>
                    <div>
                        <div class="title">
                            <div class="dash dash-left"></div>
                                API
                            <div class="dash dash-right"></div>
                        </div>
                        <div class="d-flex">
                            <button class="secondary-btn border-left" id="btn-get-info">
                                ${ICON_UPLOAD}
                                Info
                            </button>
                            <button class="secondary-btn border-right" id="btn-extract-questions">
                                ${ICON_DOWNLOAD}
                                Extract
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div id="log-div"></div>
        </div>
        <div class="d-flex" id="sticky-buttons">
            <button class="secondary-btn border-left border-right" id="btn-toggle-modal">
                ${ICON_WINDOW_MAXIMIZE}
            </button>
            <button class="secondary-btn border-left border-right" id="btn-toggle-settings">
                ${ICON_BUG}
            </button>
            <button class="secondary-btn border-left border-right" id="btn-toggle-window">
                ${ICON_EYE_SEE}
            </button>
        </div>
        <div id="modal-wrapper" class="d-none">
            <div id="modal"></div>
        </div>
        `)

    const dataInput = document.getElementById('data-input');
    const logDiv = document.getElementById('log-div');

    ///document?.querySelector('.website-view')?.style.display = 'none';

    dataInput.value = JSON.stringify({
        question: "",
        answers: []
    }, null, 2);

    setTimeout(() => {

        let clickedTabButtonIds = [];

        setInterval(() => {
            if (document.getElementById('auto-mode-checkbox')?.checked) {
                
                document.getElementById('btn-auto-mode').classList.remove('pulse');
                addLogInfo("Automatic loop", line());

                //todo
                /*
                    document.querySelector('iframe[name="scormdriver_content"]').contentDocument.querySelector('#page-wrap').scrollTop = document.querySelector('iframe[name="scormdriver_content"]')?.contentDocument?.querySelector('#page-wrap').scrollHeight
                */

                let nextPageBtn = document?.querySelector('.next-page-button');
                let checkButton = document?.querySelector('.id-check-button');
                let sceneButtons = Array.from(document?.querySelectorAll('.scene-button'));
                let continueBtn = document.querySelector('iframe[name="scormdriver_content"]')?.contentDocument?.querySelector('.continue-btn');
                let lessonNavLink = document.querySelector('iframe[name="scormdriver_content"]')?.contentDocument?.querySelector('.lesson-nav-link__link.lesson-nav-link__link--theme-default[data-direction="next"]');
                let flashcards = document.querySelector('iframe[name="scormdriver_content"]')?.contentDocument?.querySelectorAll('li.flashcard:not(.flashcard--flipped)');
                let accordionButtons = document.querySelector('iframe[name="scormdriver_content"]')?.contentDocument?.querySelectorAll('button.blocks-accordion__header[aria-expanded="false"]');
                let quizOptions = document.querySelector('iframe[name="scormdriver_content"]')?.contentDocument?.querySelectorAll('input.quiz-multiple-choice-option__input, input.quiz-multiple-response-option__input');
                let tabButtons = document.querySelector('iframe[name="scormdriver_content"]')?.contentDocument?.querySelectorAll('button.blocks-tabs__header-item');

                if(nextPageBtn && !nextPageBtn.disabled) {
                    addLogInfo('Clause 1: Found next page button and not disabled', line());
                    let sectionEndNextPageBtn = document.querySelector('#section-end #continue-button');
                    if(sectionEndNextPageBtn && sectionEndNextPageBtn.style.display !== 'none') {
                        addLogInfo('Clause 1: Found next page button in section end and not hidden', line());
                        nextPageBtn.click();
                        addLogSuccess('Clause 1: Clicked next page button', line());
                        document.getElementById('btn-auto-mode').classList.add('pulse');
                    }
                }
                else if (checkButton) {
                    addLogInfo('Clause 2: Found check button', line());
                    if(checkButton.disabled) { 
                        document.querySelector('li.answer.index-1')?.click()
                        addLogSuccess("Clause 2: li.answer.index-1 clicked", line());
                        document.getElementById('btn-auto-mode').classList.add('pulse');
                    }
                    else {
                        checkButton.click();
                        addLogSuccess("Clause 2: checkButton clicked", line());
                        document.getElementById('btn-auto-mode').classList.add('pulse');
                    }
                }
                else if (sceneButtons && sceneButtons.length > 0) {
                    addLogInfo('Clause 3: Found scene buttons', line());
                    sceneButtons.forEach(e => {
                        if(!e.classList.contains('viewed')) {
                            e.click();
                            addLogSuccess("Clause 3: sceneButton clicked", line());
                            document.getElementById('btn-auto-mode').classList.add('pulse');
                        }
                    });
                }
                else if(continueBtn && !continueBtn.disabled) {
                    addLogInfo('Clause 4: Found continue button and not disabled', line());
                    continueBtn.click();
                    addLogSuccess('Clause 4: Clicked continue button', line());
                    document.getElementById('btn-auto-mode').classList.add('pulse');
                }
                else if(lessonNavLink) {
                    addLogInfo('Clause 5: Found lesson nav link', line());
                    lessonNavLink.click();
                    addLogSuccess('Clause 5: Clicked lesson nav link', line());
                    document.getElementById('btn-auto-mode').classList.add('pulse');
                }
                else if (flashcards && flashcards.length > 0) {
                    addLogInfo('Clause 6: Found flashcards', line());
                    flashcards.forEach(e => {
                        e.click();
                        addLogSuccess("Clause 6: flashcard clicked", line());
                        document.getElementById('btn-auto-mode').classList.add('pulse');
                    });
                }
                else if (accordionButtons && accordionButtons.length > 0) {
                    addLogInfo('Clause 7: Found accordion buttons', line());
                    accordionButtons.forEach(e => {
                        e.click();
                        addLogSuccess("Clause 7: accordion button clicked", line());
                        document.getElementById('btn-auto-mode').classList.add('pulse');
                    });
                }
                else if (quizOptions && quizOptions.length > 0) {
                    addLogInfo('Clause 8: Found quiz options', line());
                    quizOptions.forEach(e => {
                        e.click();
                        addLogSuccess("Clause 8: quiz option clicked", line());
                        document.getElementById('btn-auto-mode').classList.add('pulse');
                    });
                    let submitButton = document.querySelector('iframe[name="scormdriver_content"]')?.contentDocument?.querySelectorAll('button.quiz-card__button');
                    if(submitButton && submitButton.length > 0 && submitButton[submitButton.length - 1].getAttribute('aria-hidden') !== 'true') {
                        submitButton[submitButton.length - 1].click();
                        addLogSuccess("Clause 8: quiz submit button clicked", line());
                        document.getElementById('btn-auto-mode').classList.add('pulse');
                    }
                }
                else {
                    if(tabButtons && tabButtons.length > 0) {
                        // No way to know if they were already clicked
                        addLogSuccess("Clause 9.1: found tab buttons", line());
                        tabButtons.forEach(e => {
                            if(clickedTabButtonIds.includes(e.id)) {
                                addLogInfo("Clause 9.1: tab button already clicked", line());
                            }
                            else {
                                e.click();
                                clickedTabButtonIds.push(e.id);
                                addLogSuccess("Clause 9.1: tab button clicked", line());
                                document.getElementById('btn-auto-mode').classList.add('pulse');
                            }
                        });
                    }
                }
    
                // let continueButton1 = document.querySelector('[aria-label="Continue   Trigger this button to go to the next slide"]');
                // if(continueButton1) {
                //     try {
                //         continueButton1.click();
                //         addLogSuccess('Clicked Continue automatically', line());
                //     }
                //     catch(e) {
                //         addLogError(e, line());
                //     }
                // }

                // let continueButton2 = document.querySelector('[data-acc-text="NEXT"]');
                // if(continueButton2) {
                //     try {
                //         continueButton2.click();
                //         addLogSuccess('Clicked Continue automatically', line());
                //     }
                //     catch(e) {
                //         addLogError(e, line());
                //     }
                // }
            }
    
        }, 3000);
    }, 5000);

    function line() {
        var e = new Error();
        if (!e.stack) try {
            // IE requires the Error to actually be throw or else the Error's 'stack'
            // property is undefined.
            throw e;
        } catch (e) {
            if (!e.stack) {
                return 0; // IE < 10, likely
            }
        }
        var stack = e.stack.toString().split(/\r\n|\n/);
        // We want our caller's frame. It's index into |stack| depends on the
        // browser and browser version, so we need to search for the second frame:
        var frameRE = /:(\d+:\d+)[^\d]*$/;
        do {
            var frame = stack.shift();
        } while (!frameRE.exec(frame) && stack.length);

        let result = frameRE.exec(stack.shift())[1].split(':');

        return (result[0] - 1) + ":" + result[1];
    }

    function generateLogText(log, line) {
        var d = new Date();

        return `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}:${d.getSeconds().toString().padStart(2, "0")} ${log} <${line}>`;
    }

    function addLogInfo(log, line) {
        let text = generateLogText(log, line);

        console.info(text);
        logDiv.insertAdjacentHTML('beforeend', `<span style="color: yellow">${text}</span>`);
        logDiv.scrollTop = logDiv.scrollHeight;
    }

    function addLogSuccess(log, line) {
        let text = generateLogText(log, line);

        console.log(text);
        logDiv.insertAdjacentHTML('beforeend', `<span style="color: lime">${text}</span>`);
        logDiv.scrollTop = logDiv.scrollHeight;
    }

    function addLogError(log, line) {
        let text = generateLogText(log, line);

        console.error(text);
        logDiv.insertAdjacentHTML('beforeend', `<span style="color: red">${text}</span>`);
        logDiv.scrollTop = logDiv.scrollHeight;
    }

    function extractText(useIFrame = true) {
        let iframe = document.querySelector('iframe');
        let entries1 = [];
        let entries2 = [];
        if (iframe && useIFrame) {
            entries1 = [...new Set(Array.from(iframe.contentDocument.querySelectorAll('*')).map(x => x.getAttribute('aria-label')).filter(x => x))];
            entries2 = [...new Set(Array.from(iframe.contentDocument.querySelectorAll('*')).map(x => x.innerText).filter(x => x))];
        }

        let iframeDiv = document.querySelector("#frame");
        let entries3 = [];
        let entries4 = [];
        if (iframeDiv && useIFrame) {
            entries3 = [...new Set(Array.from(iframeDiv.querySelectorAll('*')).map(x => x.getAttribute('aria-label')).filter(x => x))];
            entries4 = [...new Set(Array.from(iframeDiv.querySelectorAll('*')).map(x => x.innerText).filter(x => x))];
        }

        return [
            document?.querySelector('.exam-question.active .question-text')?.innerText ?? "",
            document.querySelector('iframe[name="scormdriver_content"]')?.contentDocument?.querySelector('div.quiz-card.quiz-card--active div.quiz-card__title p')?.innerText ?? "",
            ...entries1, 
            ...entries2, 
            ...entries3, 
            ...entries4
        ];
    }

    if (document.getElementById('divConnectionMonitor')) {
        document.getElementById('divConnectionMonitor').classList.add('d-none');
    }

    document.getElementById('btn-auto-mode').addEventListener("click", () => {
        let chechkbox = document.getElementById('auto-mode-checkbox');

        chechkbox.checked = !chechkbox.checked;

        document.getElementById('icon-robot-path').setAttribute("fill", chechkbox.checked ? "#00ff00" : "#ffffff4d");
        document.getElementById('icon_eye_see_path')?.setAttribute("fill", chechkbox.checked ? "#00ff00" : "#ffffff");
        document.getElementById('icon_eye_hide_path')?.setAttribute("fill", chechkbox.checked ? "#00ff00" : "#ffffff");
        document.getElementById('btn-auto-mode').style.color = chechkbox.checked ? "#00ff00" : "#ffffff4d";
        if (chechkbox.checked) {
            document.getElementById('btn-auto-mode').classList.add('pressed');
        }
        else {
            document.getElementById('btn-auto-mode').classList.remove('pressed')
        }
    });

    document.getElementById('btn-auto-clear').addEventListener("click", () => {
        let chechkbox = document.getElementById('auto-clear-checkbox');

        chechkbox.checked = !chechkbox.checked;

        document.getElementById('icon-trash-auto-path').setAttribute("fill", chechkbox.checked ? "#00ff00" : "#ffffff4d");
        if (chechkbox.checked) {
            document.getElementById('btn-auto-clear').classList.add('pressed');
        }
        else {
            document.getElementById('btn-auto-clear').classList.remove('pressed')
        }
    });

    document.getElementById('btn-clear').addEventListener("click", () => {
        dataInput.value = JSON.stringify({
            question: "",
            answers: []
        }, null, 2);
        document.querySelectorAll('.highlight').forEach(e => {
            e.remove();
        })
    });

    function setQuestion(text) {
        let data = JSON.parse(dataInput.value);
        data.question = text;

        dataInput.value = JSON.stringify(data, null, 2);
    }

    Array.from(document.getElementsByClassName('btn-set-q')).forEach(function (element) {
        console.log("1:" + element);
        element.addEventListener("click", () => {
            console.log("2:" + element);
            setQuestion(element.getAttribute("q-value"));

            document.getElementById('btn-extract-question').click();
        })
    });

    document.getElementById('btn-set-q-__').addEventListener("click", () => {
        setQuestion('___');

        document.getElementById('btn-extract-question').click();
    });

    document.getElementById('btn-set-q-which').addEventListener("click", () => {
        setQuestion('which of the following');

        document.getElementById('btn-extract-question').click();
    });

    document.getElementById('btn-set-q-what-is').addEventListener("click", () => {
        setQuestion('what is');

        document.getElementById('btn-extract-question').click();
    });

    document.getElementById('btn-set-a-true').addEventListener("click", () => {
        let data = JSON.parse(dataInput.value);
        data.answers = ['True'];

        dataInput.value = JSON.stringify(data, null, 2);
    });

    document.getElementById('btn-set-a-false').addEventListener("click", () => {
        let data = JSON.parse(dataInput.value);
        data.answers = ['False'];

        dataInput.value = JSON.stringify(data, null, 2);
    });

    document.getElementById('btn-extract-question').addEventListener("click", () => {

        try {
            let data = JSON.parse(dataInput.value);
            let filteredEntries = extractText();

            filteredEntries = filteredEntries.filter(item =>
                item.replace(/\s/g, "").toLowerCase().includes(data.question.replace(/\s/g, "").toLowerCase())
            ).sort((a, b) => a.length - b.length)

            if (filteredEntries.length != 0) {
                addLogInfo('Length of filtered is ' + filteredEntries.length, line())

                dataInput.value = JSON.stringify({
                    question: filteredEntries[0].trim(),
                    answers: []
                }, null, 2);

                document.getElementById('modal').innerHTML = "";
                
                filteredEntries.forEach(text => {
                    document.getElementById('modal').insertAdjacentHTML('beforeend', `
                        <button class="btn-set-q secondary-btn border-left border-right" q-value="${text}">
                        "${text}"
                        </button>
                        `)
                })

                Array.from(document.getElementsByClassName('btn-set-q')).forEach(function (element) {
                    element.addEventListener("click", () => {
                        setQuestion(element.getAttribute("q-value"));
                        document.getElementById('btn-extract-question').click();
                        hideModal();
                    })
                });
            }
            else {
                addLogError("Failed to extract question", line());
            }

        }
        catch (e) {
            addLogError(e, line());
        }

    });

    document.getElementById('btn-extract-answer').addEventListener("click", () => {

        try {
            let data = JSON.parse(dataInput.value);
            let filteredEntries = extractText();

            filteredEntries = filteredEntries.filter(item =>
                item.replace(/\s/g, "").toLowerCase().includes(data.answers[0].replace(/\s/g, "").toLowerCase())
            ).sort((a, b) => a.length - b.length)

            if (filteredEntries.length != 0) {
                addLogInfo('Length of filtered is ' + filteredEntries.length, line())

                dataInput.value = JSON.stringify({
                    question: data.question,
                    answers: [filteredEntries[0].trim()]
                }, null, 2);

                /*document.getElementById('modal').innerHTML = "";
                
                filteredEntries.forEach(text => {
                    document.getElementById('modal').insertAdjacentHTML('beforeend', `
                        <button class="btn-set-q secondary-btn border-left border-right" q-value="${text}">
                        "${text}"
                        </button>
                        `)
                })

                Array.from(document.getElementsByClassName('btn-set-q')).forEach(function (element) {
                    element.addEventListener("click", () => {
                        setQuestion(element.getAttribute("q-value"));
                        document.getElementById('btn-extract-question').click();
                        hideModal();
                    })
                });*/
            }
            else {
                addLogError("Failed to extract answer", line());
            }

        }
        catch (e) {
            addLogError(e, line());
        }

    });

    function gmRequest(method, url, body = null, headers = {}) {
        return new Promise((resolve, reject) => {
            GM_xmlhttpRequest({
                method,
                url,

                headers: {
                    "Content-Type": "application/json",
                    ...headers
                },

                data: body ? JSON.stringify(body) : null,

                onload: response => {
                    resolve({
                        ok: response.status >= 200 && response.status < 300,
                        status: response.status,
                        responseText: response.responseText,
                        response: response.response
                    });
                },

                onerror: reject
            });
        });
    }

    document.getElementById('btn-get-question').addEventListener("click", async () => {

        try {
            
            if(document.getElementById('auto-clear-checkbox').checked) {
                document.getElementById('btn-clear').click();
            }

            let data = JSON.parse(dataInput.value);
            let useIFrame = !window.location.href.startsWith("https://lms.clicksafety.com/pluginfile.php");
            let queries = extractText(useIFrame);
            queries = queries
                        .filter(q => !q.includes('\n') && q.includes(" "))
                        .sort((a, b) => b.length - a.length);
            if (data.question) {
                queries = [data.question];
                //queries.unshift(data.question);
            }

            //let queryUrl = url + '?' + queries.map(q => 'questions=' + encodeURIComponent(q)).join('&');
            let queryUrl = url + '/get';

            addLogInfo('Fetching question', line());
            //const response = await gmRequest("GET", url);
            const response = await gmRequest(
                "POST",
                queryUrl,
                queries,
                {
                    "Content-Type": "application/json"
                }
            );

            if (response.ok) {
                const parsedObject = JSON.parse(await response.responseText); // Parsing the JSON string
                const prettyJsonString = JSON.stringify(parsedObject, null, 2);
                dataInput.value = prettyJsonString;

                let allElements = [
                    ...document.querySelectorAll('*'), // document elements
                    ...(document.querySelector('iframe')?.contentDocument.querySelectorAll('*') ?? []), // iframe elements
                    ...(document.querySelector('iframe[name="scormdriver_content"]')?.contentDocument.querySelectorAll('*') ?? []) // #frame elements
                ];

                document.querySelectorAll('.highlight').forEach(e => {
                    e.remove();
                })

                parsedObject.answers.forEach(ans => {

                    let answerElements = allElements.filter(e => 
                        e.getAttribute('aria-label')?.replace(/\s/g, "")?.toLowerCase()?.includes(ans.replace(/\s/g, "").toLowerCase())
                        ||
                        e.getAttribute('data-acc-text')?.replace(/\s/g, "")?.toLowerCase()?.includes(ans.replace(/\s/g, "").toLowerCase())
                        ||
                        (e.classList.contains('option-text') && e.textContent?.replace(/\s/g, "")?.toLowerCase()?.includes(ans.replace(/\s/g, "").toLowerCase()))
                        ||
                        (e.matches('[data-testid="quiz-mc-option-text"]') &&
                            [...e.querySelectorAll('p')].some(p =>
                                p.textContent?.replace(/\s/g, "").toLowerCase()
                                    .includes(ans.replace(/\s/g, "").toLowerCase())
                            ))
                        ||
                        (e.classList.contains('quiz-multiple-choice-option__label') && e.textContent?.replace(/\s/g, "")?.toLowerCase()?.includes(ans.replace(/\s/g, "").toLowerCase()))
                    );          

                    answerElements.forEach(e => {
                        if (e) {
                            document.getElementsByTagName('body')[0].insertAdjacentHTML('beforeend', `
                                <div class="highlight" style="top: ${e.getBoundingClientRect().top + window.scrollY}px; height: ${e.clientHeight}px">
                                </div>
                            `)
                        }
                    });
                })

                addLogSuccess('Fetched answers for "' + dataInput.value + '"', line())
            }
            else {

                addLogError(await response.responseText, line());
            }
        }
        catch (e) {
            addLogError(e, line());
        }

    });

    document.getElementById('btn-post-question').addEventListener("click", async () => {

        try {
            let data = JSON.parse(dataInput.value);

            addLogInfo('Saving question "' + data.question + '"', line());
            const response = await gmRequest(
                "POST",
                url,
                data,
                {
                    "Content-Type": "application/json"
                }
            );

            if (response.ok) {
                addLogSuccess('Saved answers for "' + data.question + '"', line())
            }
            else {
                addLogError(await response.responseText, line());
            }
        }
        catch (e) {
            addLogError(e, line());
        }
    })

    document.getElementById('btn-put-question').addEventListener("click", async () => {

        try {
            if (confirm("Update question?") == true) {

                let data = JSON.parse(dataInput.value);

                addLogInfo('Updating question "' + data.question + '"', line());
                const response = await gmRequest(
                    "PUT",
                    url,
                    data,
                    {
                        "Content-Type": "application/json"
                    }
                );

                if (response.ok) {
                    addLogSuccess('Updated answers for "' + data.question + '"', line())
                }
                else {
                    addLogError(await response.responseText, line());
                }
            }
        }
        catch (e) {
            addLogError(e, line());
        }
    })


    document.getElementById('btn-get-info').addEventListener("click", async () => {

        try {
            addLogSuccess("Version: " + GM_info.script.version, line());
            addLogInfo('Fetching status', line());

            try {

                const response1 = await gmRequest("GET", url + "/status");

                if (response1.status === 200) {

                    addLogSuccess(`Status: ${response1.status}`, line());

                    addLogInfo('Fetching statistics', line());

                    const response2 = await gmRequest("GET", url + "/statistics");

                    if (response2.status === 200) {

                        const parsedObject = JSON.parse(response2.responseText);

                        parsedObject.forEach(value => {
                            addLogSuccess(value, line());
                        });

                    } else {

                        addLogError(`Statistics status: ${response2.status}`, line());
                    }

                } else {

                    addLogError(`Status: ${response1.status}`, line());
                }

            } catch (e) {

                addLogError(`Request failed: ${e}`, line());
            }

            // const response1 = await fetch(url + "/status", {
            //     method: "GET"
            // });

            // if (response1.ok) {

            //     addLogSuccess(`Status: ${response1.status}`, line())

            //     addLogInfo('Fetching statistics', line());
            //     const response2 = await fetch(url + "/statistics", {
            //         method: "GET"
            //     });

            //     if (response2.ok) {
            //         const parsedObject = JSON.parse(await response2.text());
            //         parsedObject.forEach(value => {
            //             addLogSuccess(value, line())
            //         });
            //     }
            // }
            // else {

            //     addLogError(`Status: ${response1.status}`, line());
            // }
        }
        catch (e) {
            addLogError(e, line());
        }

    });

    let toggleWindowBtn = document.getElementById('btn-toggle-window');
    toggleWindowBtn.addEventListener('click', function () {

        let container = document.getElementById('container-div');
        let btnToggleModal = document.getElementById('btn-toggle-modal');
        let btnToggleSettings = document.getElementById('btn-toggle-settings');

        if (container.style.display == 'none') {
            container.style.display = 'flex';
            toggleWindowBtn.innerHTML = ICON_EYE_SEE
            btnToggleModal.style.display = '';
            btnToggleSettings.style.display = '';
        }
        else {
            container.style.display = 'none';
            toggleWindowBtn.innerHTML = ICON_EYE_HIDE;
            btnToggleModal.style.display = 'none';
            btnToggleSettings.style.display = 'none';
        }

        let chechkbox = document.getElementById('auto-mode-checkbox');
        document.getElementById('icon_eye_see_path')?.setAttribute("fill", chechkbox.checked ? "#00ff00" : "#ffffff");
        document.getElementById('icon_eye_hide_path')?.setAttribute("fill", chechkbox.checked ? "#00ff00" : "#ffffff");
    });

    let toggleSettingsBtn = document.getElementById('btn-toggle-settings');
    toggleSettingsBtn.addEventListener('click', function () {

        let mainContainer = document.getElementById('container-div');
        let settingsContainer = document.getElementById('settings-container');

        if (settingsContainer.classList.contains("d-none")) {
            toggleSettingsBtn.innerHTML = ICON_BUG_SLASH;
            settingsContainer.classList.remove("d-none");
            mainContainer.classList.remove('height-100');
            mainContainer.classList.add('height-150');
        }
        else {
            toggleSettingsBtn.innerHTML = ICON_BUG;
            settingsContainer.classList.add("d-none");
            mainContainer.classList.remove('height-150');
            mainContainer.classList.add('height-100');
        }
    });

    function showModal() {
        if (document.getElementById('modal-wrapper').classList.contains("d-none")) {
            document.getElementById('modal-wrapper').classList.remove("d-none");
            document.getElementById('btn-toggle-modal').innerHTML = ICON_WINDOW_MINIMIZE;
        }
    }

    function hideModal() {
        if (!document.getElementById('modal-wrapper').classList.contains("d-none")) {
            document.getElementById('modal-wrapper').classList.add("d-none");
            document.getElementById('btn-toggle-modal').innerHTML = ICON_WINDOW_MAXIMIZE;
        }
    }

    document.getElementById('btn-toggle-modal').addEventListener('click', function () {

        if (document.getElementById('modal-wrapper').classList.contains("d-none")) {
            showModal();
        }
        else {
            hideModal();
        }
    });

    document.getElementById('btn-extract-questions').addEventListener('click', function () {

        Array.from(document.querySelectorAll('.exam-question-list.show-feedback .exam-question')).map(e => {
            let question = e.querySelector('.question-text')?.textContent;
            let answers = Array.from(e.querySelectorAll('.question-option.answer-correct')).map(a => a.textContent?.replace("Correct Answer", ""));

            if(question && answers.length > 0) {
                dataInput.value = JSON.stringify({
                    question: question,
                    answers: answers
                }, null, 2);

                document.getElementById('btn-post-question').click();
            }
        });
    });

    document.getElementById('btn-set-url-prod').addEventListener('click', function () {

        url = PROD_URL;
        document.getElementById('url-text').textContent = url;
    });

    document.getElementById('btn-set-url-test').addEventListener('click', function () {

        url = TEST_URL;
        document.getElementById('url-text').textContent = url;
    });

    document.getElementById('btn-set-url-custom').addEventListener('click', function () {

        let customUrl = prompt("Enter custom url");
        if (customUrl != null) {
            url = customUrl;
            document.getElementById('url-text').textContent = url;
        }
    });


})();
