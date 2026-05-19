// src/components/TutorialSteps.jsx
import React from 'react';
import StepCard from './StepCard';
import Term from './Term';

function TutorialSteps() {
  return (
    <div className="max-w-4xl mx-auto py-8">
      
      <div className="mb-8 text-center">
        
      </div>

      <StepCard 
        number="1" 
        title="The AI Blueprint: Generating Your Code"
      >
        <p>
          You are currently using a custom-tuned AI Gem designed to act as an expert frontend developer. Your first step is simply to tell it what you want to build. 
        </p>
        <p>
          Because of how this specific Gem is programmed, it will give you complete, untruncated files using <Term name="React" definition="A popular JavaScript library for building user interfaces. It lets you build your site out of 'Components'—reusable building blocks like a Header or a ProfileCard." /> and Tailwind CSS. Notice how the AI puts a comment at the very top of every code block, like <code>// src/components/Button.jsx</code>. This is your blueprint. It tells you exactly what to name the file and what folder to put it in.
        </p>
        <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-lg text-blue-900 text-sm">
          <strong>Next Action:</strong> Keep your chat window with the AI open! You will need to copy and paste those exact files in Step 3.
        </div>
      </StepCard>

      <StepCard 
        number="2" 
        title="Preparing Your Workshop: VS Code"
      >
        <p>
          Visual Studio Code (VS Code) is your <Term name="IDE" definition="Integrated Development Environment. A professional text editor designed specifically for writing, managing, and debugging code." />. It is where you will write your code, manage your project files, and preview your website.
        </p>
        <p className="font-semibold text-gray-800 mt-4">Step-by-Step Setup:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Download & Install:</strong> Grab VS Code from <code>code.visualstudio.com</code>. You will also need to install <Term name="Node.js" definition="The background engine required to run and build React applications on your computer." /> from <code>nodejs.org</code>.</li>
          <li><strong>Open a Folder:</strong> Create a new empty folder on your computer (e.g., <code>my-ai-app</code>) and drag it into the VS Code window. This is your empty project workspace.</li>
          <li><strong>Open the Terminal:</strong> At the top of VS Code, click <em>Terminal &gt; New Terminal</em>. This is where you will run the commands in the next steps.</li>
        </ul>
      </StepCard>

      <StepCard 
        number="3" 
        title="Scaffolding & Pasting the Code"
        commands={[
          "# 1. Create the React app structure inside your current folder",
          "npm create vite@latest . -- --template react",
          "# 2. Install Tailwind CSS v4 and core dependencies",
          "npm install tailwindcss @tailwindcss/vite",
          "# 3. Start the local preview server",
          "npm run dev"
        ]}
      >
        <p>
          Instead of creating dozens of project files manually, we use <Term name="Vite" definition="A tool that sets up your project structure and provides a lightning-fast local preview server." />. Run the commands below in your VS Code terminal to generate the foundation.
        </p>
        <p>
          Once your foundation is built, it's time to build your app:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Look at the code the Gem gave you in Step 1.</li>
          <li>In VS Code's left sidebar, find the <code>src</code> folder.</li>
          <li>Create new files exactly matching the names the AI gave you (e.g., <code>App.jsx</code>, <code>index.css</code>). Create folders if necessary (like a <code>components</code> folder).</li>
          <li>Copy the code from the AI and paste it into the matching files. Save them!</li>
        </ul>
        <p className="mt-4 font-semibold text-emerald-700">
          Once you run <code>npm run dev</code>, hold CTRL (or CMD on Mac) and click the <code>http://localhost:5173</code> link in your terminal to see your app live on your computer!
        </p>
      </StepCard>

      <StepCard 
        number="4" 
        title="Saving Your State: GitHub Desktop"
      >
        <p>
          If you've ever had files named <code>Final_Mix_v2_ActuallyFinal.wav</code>, you know file management can get messy. <Term name="GitHub Desktop" definition="A visual application that makes using Git version control easy, bypassing the need to type complex terminal commands." /> tracks every single change you make and backs it up to the cloud.
        </p>
        <p className="font-semibold text-gray-800 mt-4">Step-by-Step Setup:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Create an Account:</strong> Go to <code>GitHub.com</code> and make a free account.</li>
          <li><strong>Get the App:</strong> Download and install GitHub Desktop. Sign in with your new account.</li>
          <li><strong>Create a Repository:</strong> In GitHub Desktop, go to <em>File &gt; Add Local Repository</em> and select the folder you are working in. This turns your folder into a tracked <Term name="Repository" definition="A centralized storage space for your project files and their revision history." />.</li>
          <li><strong>Publish:</strong> Click the blue <strong>Publish repository</strong> button. <em>Important:</em> Uncheck "Keep this code private" (it needs to be public for free hosting).</li>
        </ul>
      </StepCard>

      <StepCard 
        number="5" 
        title="The Launchpad: GitHub Pages"
        commands={[
          "# 1. Install the GitHub Pages deployment tool",
          "npm install gh-pages --save-dev",
          "# 2. INSTRUCTIONS FOR package.json:",
          "// Open package.json and add this near the top:",
          "// \"homepage\": \"https://YOUR_USERNAME.github.io/YOUR_REPO/\",",
          "// Then add these two lines inside the \"scripts\" section:",
          "// \"predeploy\": \"npm run build\",",
          "// \"deploy\": \"gh-pages -d dist\",",
          "# 3. Run the deploy command to push to the live web",
          "npm run deploy"
        ]}
      >
        <p>
          The best part about GitHub is that they will host your files for free using a feature called <Term name="GitHub Pages" definition="A free hosting service provided by GitHub that takes your code and turns it into a live website accessible via a public URL." />. 
        </p>
        <p>
          Because we built a React app, we can't just host the raw files—we have to "build" them into browser-friendly code first. We use a helpful tool called <code>gh-pages</code> to do this automatically. Run the install command, edit your <code>package.json</code> file as shown below, and then deploy!
        </p>
        <div className="mt-4 p-4 bg-amber-50 rounded-lg border border-amber-100 text-amber-900 text-sm">
          <strong>Pro Tip:</strong> Every time you make changes to your app and want the world to see them, just save your files, commit them in GitHub Desktop, and run <code>npm run deploy</code> in your terminal again.
        </div>
      </StepCard>
    </div>
  );
}

export default TutorialSteps;