/* eslint-disable react/prop-types */
import {Carousel, Modal} from "flowbite-react";
import {useState} from "react";

// One row in the Work list and the window that opens from it. Screenshots are optional.
// The default arrows are white and disappear on light screenshots.
const arrow = (sign, label) => (
  <span aria-label={label} className={'flex h-10 w-10 items-center justify-center rounded-full bg-gray-800/40 text-2xl text-white group-hover:bg-gray-800/70'}>{sign}</span>
);

export default function Project({title, name, role, description, highlights, tags, thumb, images, className, imageFirst}) {
  const [open, setOpen] = useState(false);
  const hasImages = Boolean(images?.length);
  const heading = <h3 className={'lg:text-8xl md:text-5xl text-3xl font-bold text-left'}>{title}</h3>;
  const picture = thumb && <img className={'w-32 lg:w-56 object-cover rounded'} src={thumb} alt=""/>;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`flex items-center justify-start gap-5 hover:bg-light-blue rounded-xl p-3 cursor-pointer duration-300 ease-in ${className}`}>
        {imageFirst ? <>{picture}{heading}</> : <>{heading}{picture}</>}
      </button>

      <Modal position={'center'} dismissible size={hasImages ? '4xl' : '2xl'} show={open} onClose={() => setOpen(false)}>
        <Modal.Header>{name}</Modal.Header>
        <Modal.Body>
          <div className={'p-1 md:p-3 flex flex-col gap-5 lg:flex-row'}>
            <div className={`flex flex-col gap-3 w-full ${hasImages ? 'lg:w-[40%]' : ''}`}>
              <p className={'font-bold'}>{role}</p>
              <p>{description}</p>
              {highlights && (
                <ul className={'list-disc pl-5 space-y-1'}>
                  {highlights.map(([label, text]) => <li key={label}><b>{label}:</b> {text}</li>)}
                </ul>
              )}
              <p className={'text-sm opacity-70'}>{tags.join(' · ')}</p>
            </div>
            {hasImages && (
              <div className={'h-52 sm:h-64 lg:h-72 xl:h-80 2xl:h-96 w-full lg:w-[60%]'}>
                <Carousel leftControl={arrow('‹', 'Previous')} rightControl={arrow('›', 'Next')}>
                  {images.map((src, i) => <img key={src} src={src} alt={`${name} screenshot ${i + 1}`} className={'h-full object-contain'}/>)}
                </Carousel>
              </div>
            )}
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}
