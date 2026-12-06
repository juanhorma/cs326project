import { getAll as getAllDives } from "../repositories/divesRepository.js";
import { getAll as getAllBuddies } from "../repositories/buddiesRepository.js";

const isOwner = (entry, actor) => entry.ownerId?.toString() === actor.id;

export const getStats = async (actor) => {
  const [dives, buddies] = await Promise.all([getAllDives(), getAllBuddies()]);

  const ownedDives = dives.filter((dive) => isOwner(dive, actor));
  const ownedBuddies = buddies.filter((buddy) => isOwner(buddy, actor));

  const numDives = ownedDives.length;
  const numBuddies = ownedBuddies.length;

  if (numDives === 0) {
    return {
      meanDepth: null,
      maximumDepth: null,
      minimumDepth: null,
      meanDiveTime: null,
      maximumDiveTime: null,
      minimumDiveTime: null,
      meanDecompressionTime: null,
      maximumDecompressionTime: null,
      numDives: 0,
      numBuddies,
    };
  }

  const decoTimes = ownedDives.flatMap((dive) =>
    Object.hasOwn(dive, "decompressionTime") &&
    Number.isFinite(dive.decompressionTime)
      ? [dive.decompressionTime]
      : [],
  );

  const meanDepth = Math.round(
    ownedDives.reduce((sum, a) => sum + a.maxDepth, 0) / numDives,
  );
  const maximumDepth = ownedDives.reduce((a, b) => Math.max(a, b.maxDepth), 0);
  const minimumDepth = ownedDives.reduce(
    (a, b) => Math.min(a, b.maxDepth),
    Infinity,
  );
  const meanDiveTime = Math.round(
    ownedDives.reduce((sum, a) => sum + a.diveTime, 0) / numDives,
  );
  const maximumDiveTime = ownedDives.reduce(
    (a, b) => Math.max(a, b.diveTime),
    0,
  );
  const minimumDiveTime = ownedDives.reduce(
    (a, b) => Math.min(a, b.diveTime),
    Infinity,
  );
  const meanDecompressionTime =
    decoTimes.length > 0
      ? Math.round(decoTimes.reduce((sum, a) => sum + a, 0) / decoTimes.length)
      : null;
  const maximumDecompressionTime =
    decoTimes.length > 0 ? decoTimes.reduce((a, b) => Math.max(a, b), 0) : null;

  return {
    numDives,
    numBuddies,
    meanDepth,
    maximumDepth,
    minimumDepth,
    meanDiveTime,
    maximumDiveTime,
    minimumDiveTime,
    meanDecompressionTime,
    maximumDecompressionTime,
  };
};
