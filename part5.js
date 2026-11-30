'use strict';
if(location.protocol!=='https:'||window.isSecureContext!==true){setText(ui.walletStatus,'Unavailable here: open this file only from secure HTTPS inside Trust Wallet’s DApp browser.','status error');setText(ui.noteStatus,'Local encryption is available only in a secure browser context.','hint');}
refresh();
