# FlexMatch Rule Visualizer: A tool to visualize Amazon GameLift FlexMatch matchmaking rules.
[日本語版はこちら](./README-ja.md)

> [!TIP]
> **▶ Try it now: [FlexMatch Rule Visualizer](https://aws-samples.github.io/sample-visualization-of-flexmatch-rule/)**. It runs in your browser with no installation.

This app simplifies the process of developing matchmaking mechanisms and accelerates development for developers, designers, and producers.

![Screenshot](./assets/screenshot.png "screenshot")


## Key Features

- Visualization of various types of flexmatch rules
- Interactive rule editing and visualization
- Modern UI using AWS Cloudscape Design System

## QuickStart

1. Execute following commands
   ```bash
   git clone https://github.com/<this repository>/flexmatch-visualizer.git
   cd flexmatch-visualizer
   npm install
   npm run dev
   ```

2. Open `http://localhost:5173` in your browser (port number may vary).

## Test
Run `npm test`. It checks that every official FlexMatch rule set example in `src/test/fixtures/official-examples` renders.

## Security
See [CONTRIBUTING](./CONTRIBUTING.md) for more information.

## License
This library is licensed under the MIT-0 License. See the [LICENSE](./LICENSE) file.
