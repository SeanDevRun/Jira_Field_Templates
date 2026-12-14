# Forge Hello World

This project contains a Forge app written in Javascript that displays `Hello World!` in a Jira issue action. 

See [developer.atlassian.com/platform/forge/](https://developer.atlassian.com/platform/forge) for documentation and tutorials explaining Forge.

## Requirements

See [Set up Forge](https://developer.atlassian.com/platform/forge/set-up-forge/) for instructions to get set up.

## Quick start

- Modify your app frontend by editing the `src/frontend/index.jsx` file.

- Modify your app backend by editing the `src/resolvers/index.js` file to define resolver functions. See [Forge resolvers](https://developer.atlassian.com/platform/forge/runtime-reference/custom-ui-resolver/) for documentation on resolver functions.

- Build and deploy your app by running:
```
forge deploy
```

- Install your app in an Atlassian site by running:
```
forge install
```

- Develop your app by running `forge tunnel` to proxy invocations locally:
```
forge tunnel
```

### Notes
- Use the `forge deploy` command when you want to persist code changes.
- Use the `forge install` command when you want to install the app on a new site.
- Once the app is installed on a site, the site picks up the new app changes you deploy without needing to rerun the install command.

### Commands

- `npm run lint` Runs forge lint to catch manifest, scope, or module issues before deploying.   
- `npm run deploy` Bundles and deploys to your default development environment. Minor changes update automatically on already-installed sites without needing an upgrade.   
- `npm run upgrade` Runs forge install --upgrade so an already-installed site picks up major app version bumps (such as new manifest.yml scopes).
- `npm run ship` Chains deploy and upgrade together (forge deploy && forge install --upgrade), stopping automatically if forge deploy fails.
- `npm run deploy:prod` / `npm run ship:prod` Targets the production environment explicitly via -e production. 
- `npm run tunnel` / `npm run logs` Helpful local development commands while iterating on your resolver and UI Kit modal.

## Support

See [Get help](https://developer.atlassian.com/platform/forge/get-help/) for how to get help and provide feedback.
