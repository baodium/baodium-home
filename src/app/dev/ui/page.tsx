"use client";

import { useState } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Button } from "@/components/ui/Button";
import { Link } from "@/components/ui/Link";
import { Tag } from "@/components/ui/Tag";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import { Table } from "@/components/ui/Table";
import { Callout } from "@/components/ui/Callout";
import { Dialog } from "@/components/ui/Dialog";
import { Tooltip } from "@/components/ui/Tooltip";
import { Kbd } from "@/components/ui/Kbd";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";

const rows = [
  { id: "a", name: "Larder", status: "Open" },
  { id: "b", name: "Northlight", status: "Resolved" },
  { id: "c", name: "Porch", status: "Open" },
];

export default function DevUiPage() {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <>
      <Header />
      <main id="main" className="site-main mx-auto max-w-[var(--content-max)] px-[var(--gutter-mobile)] py-10 md:px-[var(--gutter)]">
        <PageHeader
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "UI catalog" }]}
          eyebrow="Internal"
          title="UI catalog"
          description="Catalog of every shared primitive and variant; this route is noindex and off the sitemap."
        />

        <section className="mb-12 space-y-4" aria-labelledby="buttons">
          <h2 id="buttons" className="text-[length:var(--text-2xl)] font-semibold leading-[var(--leading-2xl)]">
            Button
          </h2>
          <div className="flex flex-wrap gap-3">
            <Button variant="primary" size="md">
              Primary md
            </Button>
            <Button variant="secondary" size="md">
              Secondary md
            </Button>
            <Button variant="ghost" size="md">
              Ghost md
            </Button>
            <Button variant="primary" size="sm">
              Primary sm
            </Button>
            <Button variant="secondary" size="sm">
              Secondary sm
            </Button>
            <Button variant="ghost" size="sm">
              Ghost sm
            </Button>
          </div>
        </section>

        <section className="mb-12 space-y-4" aria-labelledby="links">
          <h2 id="links" className="text-[length:var(--text-2xl)] font-semibold leading-[var(--leading-2xl)]">
            Link
          </h2>
          <div className="flex flex-wrap gap-6">
            <Link href="/labs">Inline link</Link>
            <Link href="/labs" trailingIcon>
              With trailing icon
            </Link>
          </div>
        </section>

        <section className="mb-12 space-y-4" aria-labelledby="tags">
          <h2 id="tags" className="text-[length:var(--text-2xl)] font-semibold leading-[var(--leading-2xl)]">
            Tag
          </h2>
          <div className="flex flex-wrap gap-2">
            <Tag tone="neutral">Neutral</Tag>
            <Tag tone="accent">Accent</Tag>
            <Tag tone="status" status="ok">
              Ok
            </Tag>
            <Tag tone="status" status="warn">
              Warn
            </Tag>
            <Tag tone="status" status="bad">
              Bad
            </Tag>
            <Tag tone="status" status="info">
              Info
            </Tag>
          </div>
        </section>

        <section className="mb-12 space-y-4" aria-labelledby="tabs">
          <h2 id="tabs" className="text-[length:var(--text-2xl)] font-semibold leading-[var(--leading-2xl)]">
            Tabs
          </h2>
          <Tabs defaultValue="one">
            <TabsList>
              <TabsTrigger value="one">One</TabsTrigger>
              <TabsTrigger value="two">Two</TabsTrigger>
              <TabsTrigger value="three">Three</TabsTrigger>
            </TabsList>
            <TabsContent value="one">Panel one</TabsContent>
            <TabsContent value="two">Panel two</TabsContent>
            <TabsContent value="three">Panel three</TabsContent>
          </Tabs>
        </section>

        <section className="mb-12 space-y-4" aria-labelledby="table">
          <h2 id="table" className="text-[length:var(--text-2xl)] font-semibold leading-[var(--leading-2xl)]">
            Table
          </h2>
          <Table
            caption="Sample products"
            rows={rows}
            rowKey={(row) => row.id}
            columns={[
              {
                id: "name",
                header: "Name",
                sortable: true,
                sortValue: (row) => row.name,
                cell: (row) => row.name,
              },
              {
                id: "status",
                header: "Status",
                sortable: true,
                sortValue: (row) => row.status,
                cell: (row) => row.status,
              },
            ]}
          />
        </section>

        <section className="mb-12 space-y-4" aria-labelledby="callouts">
          <h2 id="callouts" className="text-[length:var(--text-2xl)] font-semibold leading-[var(--leading-2xl)]">
            Callout
          </h2>
          <div className="grid gap-3">
            <Callout tone="info" title="Info">
              Informational note.
            </Callout>
            <Callout tone="warn" title="Warn">
              Something needs attention.
            </Callout>
            <Callout tone="bad" title="Bad">
              Failure or error state.
            </Callout>
            <Callout tone="ok" title="Ok">
              Success or healthy state.
            </Callout>
          </div>
        </section>

        <section className="mb-12 space-y-4" aria-labelledby="dialog">
          <h2 id="dialog" className="text-[length:var(--text-2xl)] font-semibold leading-[var(--leading-2xl)]">
            Dialog
          </h2>
          <Button onClick={() => setDialogOpen(true)}>Open dialog</Button>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen} title="Example dialog">
            Keyboard Escape closes. Focus is trapped while open.
          </Dialog>
        </section>

        <section className="mb-12 space-y-4" aria-labelledby="tooltip">
          <h2 id="tooltip" className="text-[length:var(--text-2xl)] font-semibold leading-[var(--leading-2xl)]">
            Tooltip
          </h2>
          <Tooltip content="Tooltip content">
            <Button variant="secondary">Hover or focus</Button>
          </Tooltip>
        </section>

        <section className="mb-12 space-y-4" aria-labelledby="kbd">
          <h2 id="kbd" className="text-[length:var(--text-2xl)] font-semibold leading-[var(--leading-2xl)]">
            Kbd
          </h2>
          <p>
            Press <Kbd>?</Kbd> for shortcuts, <Kbd>Esc</Kbd> to close.
          </p>
        </section>

        <section className="mb-12 space-y-4" aria-labelledby="breadcrumb">
          <h2 id="breadcrumb" className="text-[length:var(--text-2xl)] font-semibold leading-[var(--leading-2xl)]">
            Breadcrumb
          </h2>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Labs", href: "/labs" },
              { label: "Incidents" },
            ]}
          />
        </section>

        <section className="mb-12 space-y-4" aria-labelledby="card">
          <h2 id="card" className="text-[length:var(--text-2xl)] font-semibold leading-[var(--leading-2xl)]">
            Card
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card href="/labs">
              <p className="font-semibold text-text">Clickable card</p>
              <p className="text-text-2">Whole card is a link; shadow on hover.</p>
            </Card>
            <Card>
              <p className="font-semibold text-text">Static card</p>
              <p className="text-text-2">Border only, no shadow.</p>
            </Card>
          </div>
        </section>

        <section className="mb-12 space-y-4" aria-labelledby="empty">
          <h2 id="empty" className="text-[length:var(--text-2xl)] font-semibold leading-[var(--leading-2xl)]">
            EmptyState
          </h2>
          <EmptyState
            title="Nothing here yet"
            description="Use this when a list or table has no rows."
            action={<Button size="sm">Add item</Button>}
          />
        </section>

        <section className="mb-12 space-y-4" aria-labelledby="skeleton">
          <h2 id="skeleton" className="text-[length:var(--text-2xl)] font-semibold leading-[var(--leading-2xl)]">
            Skeleton
          </h2>
          <div className="flex flex-col gap-2">
            <Skeleton height={16} width="40%" />
            <Skeleton height={16} width="70%" />
            <Skeleton height={96} width="100%" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
