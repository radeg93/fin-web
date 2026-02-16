import { computed, Signal } from '@angular/core';
import { signalStoreFeature, withComputed, withState } from '@ngrx/signals';

export enum RequestStatus {
  IDLE = 'IDLE',
  PENDING = 'PENDING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

// ---------------------------------------------------------------------------
// Type helpers — map a prefix string to concrete state / computed key names
// ---------------------------------------------------------------------------

type StatusKey<Prefix extends string> = `${Prefix}Status`;
type ErrorKey<Prefix extends string> = `${Prefix}Error`;

type RequestStatusState<Prefix extends string> = Record<StatusKey<Prefix>, RequestStatus> &
  Record<ErrorKey<Prefix>, string | null>;

type IsPendingKey<Prefix extends string> = `is${Capitalize<Prefix>}Pending`;

type RequestStatusComputed<Prefix extends string> = Record<
  IsPendingKey<Prefix>,
  Signal<boolean>
>;

// ---------------------------------------------------------------------------
// Store feature — adds `${prefix}Status`, `${prefix}Error` state
//                 and `is${Prefix}Pending` computed
// ---------------------------------------------------------------------------

export function withRequestStatus<Prefix extends string>(prefix: Prefix) {
  const statusKey = `${prefix}Status` as StatusKey<Prefix>;
  const errorKey = `${prefix}Error` as ErrorKey<Prefix>;
  const isPendingKey = `is${capitalize(prefix)}Pending` as IsPendingKey<Prefix>;

  return signalStoreFeature(
    withState({
      [statusKey]: RequestStatus.IDLE,
      [errorKey]: null,
    } as RequestStatusState<Prefix>),
    withComputed((state) => ({
      [isPendingKey]: computed(() => (state as any)[statusKey]() === RequestStatus.PENDING),
    })),
  );
}

// ---------------------------------------------------------------------------
// Patch helpers — return typed objects for use with patchState()
// ---------------------------------------------------------------------------

export function setPending<Prefix extends string>(prefix: Prefix) {
  return {
    [`${prefix}Status`]: RequestStatus.PENDING,
    [`${prefix}Error`]: null,
  } as RequestStatusState<Prefix>;
}

export function setFulfilled<Prefix extends string>(prefix: Prefix) {
  return {
    [`${prefix}Status`]: RequestStatus.SUCCESS,
    [`${prefix}Error`]: null,
  } as RequestStatusState<Prefix>;
}

export function setError<Prefix extends string>(prefix: Prefix, error: string) {
  return {
    [`${prefix}Status`]: RequestStatus.ERROR,
    [`${prefix}Error`]: error,
  } as RequestStatusState<Prefix>;
}

export function setIdle<Prefix extends string>(prefix: Prefix) {
  return {
    [`${prefix}Status`]: RequestStatus.IDLE,
    [`${prefix}Error`]: null,
  } as RequestStatusState<Prefix>;
}

// ---------------------------------------------------------------------------
// Internal
// ---------------------------------------------------------------------------

function capitalize<S extends string>(s: S): Capitalize<S> {
  return (s.charAt(0).toUpperCase() + s.slice(1)) as Capitalize<S>;
}
