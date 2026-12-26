import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { heapModel } from '../blocks/models';
import { Frame, useModel } from '../blocks/Stage';

const NotFound = () => {
  useModel(useMemo(heapModel, []));
  return (
    <section className="wrap grid min-h-[calc(100svh-72px)] items-center gap-x-12 pb-12 lg:grid-cols-12">
      <div className="rise relative z-10 lg:col-span-6">
        <h1 tabIndex={-1} className="text-title">
          This page fell apart
        </h1>
        <p className="mt-5 max-w-read text-lead">Nothing lives at this address. You can kick the blocks, or pick a page that still stands.</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link to="/" className="button">
            Go home
          </Link>
          <Link to="/work" className="link">
            See the work
          </Link>
        </div>
      </div>
      <Frame room="lost" alt="A heap of fallen blocks." className="h-[20rem] lg:col-span-6 lg:h-[34rem]" />
    </section>
  );
};

export default NotFound;
