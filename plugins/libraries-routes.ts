import type {LoadContext, Plugin} from '@docusaurus/types';
import {LIBRARIES} from '../src/data/libraries';

/** Adds one static route per library: /libraries/<slug>. The page component reads the slug from the URL. */
export default function librariesRoutes(_context: LoadContext): Plugin {
  return {
    name: 'brewkits-libraries-routes',
    async contentLoaded({actions}) {
      for (const lib of LIBRARIES) {
        actions.addRoute({path: `/libraries/${lib.slug}`, component: '@site/src/components/LibraryPage/index.tsx', exact: true});
      }
    },
  };
}
