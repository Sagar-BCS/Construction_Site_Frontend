/// <reference types="@angular/localize" />

import { platformBrowser } from '@angular/platform-browser';
import { AppModule } from './app/app.module';
(window as any).DeVeLoper = function() {
  console.log(`
%c👨‍💻 Developer Contact Information
%c
📧 Email: sagarrsingha@gmail.com
📱 Phone: 70081*****
🌐 GitHub: https://github.com/Sagar-BCS/Sagar-BCS
💼 LinkedIn: https://www.linkedin.com/in/smruti-sagar-raysingha-273a18208/

%cType 'DeVeLoper()' anytime to see this info again`,
    'color: #4CAF50; font-size: 14px; font-weight: bold;',
    'color: #2196F3; line-height: 1.5;',
    'color: #FF9800; font-style: italic;'
  );
};


platformBrowser().bootstrapModule(AppModule, {
  ngZoneEventCoalescing: true,
})
  .catch(err => console.error(err));
