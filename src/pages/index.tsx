import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Hero from '@site/src/components/home/Hero';
import Tracks from '@site/src/components/home/Tracks';
import Modules from '@site/src/components/home/Modules';
import Flow from '@site/src/components/home/Flow';
import {Help, Closing} from '@site/src/components/home/Help';

export default function Home(): ReactNode {
  return (
    <Layout
      title="Documentation"
      description="Guides and references for N-Ops, the open-source control plane for Linux servers, secrets, containers and jobs. Self-host it or use the managed cloud."
      wrapperClassName="nops-home">
      <Hero />
      <main>
        <Tracks />
        <Modules />
        <Flow />
        <Help />
        <Closing />
      </main>
    </Layout>
  );
}
