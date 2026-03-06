import {
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineUser,
  HiOutlineLocationMarker,
} from "react-icons/hi";

const Info = () => {
  return (
    <div className="flex flex-col gap-4 md:gap-10">
      <div className="flex flex-col md:flex-row gap-4">
        <div
          className="w-[230px] flex items-start gap-4
        "
        >
          <HiOutlineUser className="text-2xl mt-1 text-accent" />
          <div>
            <p className="text-lg">Date of Birth</p>
            <p>06 January 2006</p>
          </div>
        </div>
        <div
          className="w-[230px] flex items-start gap-4
        "
        >
          <HiOutlineMail className="text-2xl mt-1 text-accent" />
          <div>
            <p className="text-[16px]">Email Address</p>
            <p>afafabiyyu@gmail.com</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div
          className="w-[230px] flex items-start gap-4
        "
        >
          <HiOutlinePhone className="text-2xl mt-1 text-accent" />
          <div>
            <p className="text-lg">Phone</p>
            <p>+6281224236230</p>
          </div>
        </div>
        <div
          className="w-[230px] flex items-start gap-4
        "
        >
          <HiOutlineLocationMarker className="text-2xl mt-1 text-accent" />
          <div>
            <p className="text-lg">Location</p>
            <p>Bekasi, Jawa Barat</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Info;
