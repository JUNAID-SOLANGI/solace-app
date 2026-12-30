//region block: polyfills
(function () {
  if (typeof globalThis === 'object')
    return;
  Object.defineProperty(Object.prototype, '__magic__', {get: function () {
    return this;
  }, configurable: true});
  __magic__.globalThis = __magic__;
  delete Object.prototype.__magic__;
}());
if (typeof Math.imul === 'undefined') {
  Math.imul = function imul(a, b) {
    return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
  };
}
if (typeof ArrayBuffer.isView === 'undefined') {
  ArrayBuffer.isView = function (a) {
    return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
  };
}
if (typeof Array.prototype.fill === 'undefined') {
  // Polyfill from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill#Polyfill
  Object.defineProperty(Array.prototype, 'fill', {value: function (value) {
    // Steps 1-2.
    if (this == null) {
      throw new TypeError('this is null or not defined');
    }
    var O = Object(this); // Steps 3-5.
    var len = O.length >>> 0; // Steps 6-7.
    var start = arguments[1];
    var relativeStart = start >> 0; // Step 8.
    var k = relativeStart < 0 ? Math.max(len + relativeStart, 0) : Math.min(relativeStart, len); // Steps 9-10.
    var end = arguments[2];
    var relativeEnd = end === undefined ? len : end >> 0; // Step 11.
    var finalValue = relativeEnd < 0 ? Math.max(len + relativeEnd, 0) : Math.min(relativeEnd, len); // Step 12.
    while (k < finalValue) {
      O[k] = value;
      k++;
    }
    ; // Step 13.
    return O;
  }});
}
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.fill === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'fill', {value: Array.prototype.fill});
  }
});
if (typeof Math.hypot === 'undefined') {
  Math.hypot = function () {
    var y = 0;
    var length = arguments.length;
    for (var i = 0; i < length; i++) {
      if (arguments[i] === Infinity || arguments[i] === -Infinity) {
        return Infinity;
      }
      y += arguments[i] * arguments[i];
    }
    return Math.sqrt(y);
  };
}
if (typeof Math.clz32 === 'undefined') {
  Math.clz32 = function (log, LN2) {
    return function (x) {
      var asUint = x >>> 0;
      if (asUint === 0) {
        return 32;
      }
      return 31 - (log(asUint) / LN2 | 0) | 0; // the "| 0" acts like math.floor
    };
  }(Math.log, Math.LN2);
}
//endregion
(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports'], factory);
  else if (typeof exports === 'object')
    factory(module.exports);
  else
    globalThis.solace3d = factory(typeof solace3d === 'undefined' ? {} : solace3d);
}(function (_) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var isView = ArrayBuffer.isView;
  var clz32 = Math.clz32;
  var hypot = Math.hypot;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(CharSequence, 'CharSequence');
  initMetadataForClass(Number_0, 'Number');
  initMetadataForClass(Char, 'Char');
  initMetadataForInterface(Collection, 'Collection');
  initMetadataForInterface(KtList, 'List', VOID, VOID, [Collection]);
  initMetadataForInterface(Entry, 'Entry');
  initMetadataForInterface(KtMap, 'Map');
  initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
  initMetadataForCompanion(Companion);
  initMetadataForClass(Enum, 'Enum');
  initMetadataForCompanion(Companion_0);
  initMetadataForClass(Long, 'Long', VOID, Number_0);
  initMetadataForClass(arrayIterator$1);
  initMetadataForObject(Unit, 'Unit');
  initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
  initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [AbstractCollection, Collection]);
  initMetadataForClass(IteratorImpl, 'IteratorImpl');
  initMetadataForClass(ListIteratorImpl, 'ListIteratorImpl', VOID, IteratorImpl);
  initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [AbstractMutableCollection, Collection, KtList]);
  initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
  initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, AbstractMap, [AbstractMap, KtMap]);
  initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, AbstractMutableCollection, [AbstractMutableCollection, KtSet, Collection]);
  initMetadataForCompanion(Companion_1);
  initMetadataForInterface(RandomAccess, 'RandomAccess');
  initMetadataForClass(ArrayList, 'ArrayList', ArrayList_init_$Create$, AbstractMutableList, [AbstractMutableList, Collection, KtList, RandomAccess]);
  initMetadataForClass(HashMap, 'HashMap', HashMap_init_$Create$, AbstractMutableMap, [AbstractMutableMap, KtMap]);
  initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, AbstractMutableSet, [KtSet, Collection, AbstractMutableSet]);
  initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet', VOID, HashMapEntrySetBase);
  initMetadataForClass(HashSet, 'HashSet', HashSet_init_$Create$, AbstractMutableSet, [AbstractMutableSet, KtSet, Collection]);
  initMetadataForCompanion(Companion_2);
  initMetadataForClass(Itr, 'Itr');
  initMetadataForClass(KeysItr, 'KeysItr', VOID, Itr);
  initMetadataForClass(EntriesItr, 'EntriesItr', VOID, Itr);
  initMetadataForClass(EntryRef, 'EntryRef', VOID, VOID, [Entry]);
  function containsAllEntries(m) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(m, Collection)) {
        tmp = m.isEmpty_y1axqb_k$();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = m.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        // Inline function 'kotlin.collections.InternalMap.containsAllEntries.<anonymous>' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var entry = element;
        var tmp_0;
        if (!(entry == null) ? isInterface(entry, Entry) : false) {
          tmp_0 = this.containsOtherEntry_yvdc55_k$(entry);
        } else {
          tmp_0 = false;
        }
        if (!tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  }
  initMetadataForInterface(InternalMap, 'InternalMap');
  initMetadataForClass(InternalHashMap, 'InternalHashMap', InternalHashMap_init_$Create$, VOID, [InternalMap]);
  initMetadataForClass(LinkedHashMap, 'LinkedHashMap', LinkedHashMap_init_$Create$, HashMap, [HashMap, KtMap]);
  initMetadataForClass(LinkedHashSet, 'LinkedHashSet', LinkedHashSet_init_$Create$, HashSet, [HashSet, KtSet, Collection]);
  initMetadataForClass(Exception, 'Exception', Exception_init_$Create$, Error);
  initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException_init_$Create$, Exception);
  initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException_init_$Create$, RuntimeException);
  initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException_init_$Create$, RuntimeException);
  initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException_init_$Create$, RuntimeException);
  initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException_init_$Create$, RuntimeException);
  initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException_init_$Create$, RuntimeException);
  initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException_init_$Create$, RuntimeException);
  initMetadataForClass(ArithmeticException, 'ArithmeticException', ArithmeticException_init_$Create$, RuntimeException);
  initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException_init_$Create$, RuntimeException);
  initMetadataForClass(NoWhenBranchMatchedException, 'NoWhenBranchMatchedException', NoWhenBranchMatchedException_init_$Create$, RuntimeException);
  initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException_init_$Create$, RuntimeException);
  initMetadataForInterface(KProperty1, 'KProperty1');
  initMetadataForInterface(KProperty0, 'KProperty0');
  initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder_init_$Create$_0, VOID, [CharSequence]);
  initMetadataForClass(IteratorImpl_0, 'IteratorImpl');
  initMetadataForClass(ListIteratorImpl_0, 'ListIteratorImpl', VOID, IteratorImpl_0);
  initMetadataForCompanion(Companion_3);
  initMetadataForClass(AbstractList, 'AbstractList', VOID, AbstractCollection, [AbstractCollection, KtList]);
  initMetadataForCompanion(Companion_4);
  initMetadataForCompanion(Companion_5);
  initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList, RandomAccess]);
  initMetadataForObject(EmptyIterator, 'EmptyIterator');
  initMetadataForClass(ArrayAsCollection, 'ArrayAsCollection', VOID, VOID, [Collection]);
  initMetadataForClass(IntIterator, 'IntIterator');
  initMetadataForObject(EmptySet, 'EmptySet', VOID, VOID, [KtSet]);
  initMetadataForClass(EnumEntriesList, 'EnumEntriesList', VOID, AbstractList, [KtList, AbstractList]);
  initMetadataForCompanion(Companion_6);
  initMetadataForClass(IntProgression, 'IntProgression');
  initMetadataForClass(IntRange, 'IntRange', VOID, IntProgression);
  initMetadataForClass(IntProgressionIterator, 'IntProgressionIterator', VOID, IntIterator);
  initMetadataForCompanion(Companion_7);
  initMetadataForClass(UnsafeLazyImpl, 'UnsafeLazyImpl');
  initMetadataForObject(UNINITIALIZED_VALUE, 'UNINITIALIZED_VALUE');
  initMetadataForClass(Pair, 'Pair');
  initMetadataForClass(Triple, 'Triple');
  initMetadataForCompanion(Companion_8);
  initMetadataForClass(Toy3DShader, 'Toy3DShader', Toy3DShader);
  initMetadataForObject(Mat4, 'Mat4');
  initMetadataForClass(ScreenPoint, 'ScreenPoint');
  initMetadataForCompanion(Companion_9);
  initMetadataForClass(Mesh3D, 'Mesh3D');
  initMetadataForClass(FaceSpec, 'FaceSpec');
  initMetadataForObject(SolaceMeshes, 'SolaceMeshes');
  initMetadataForClass(Apple3DPlacement, 'Apple3DPlacement');
  initMetadataForClass(CanopyBlob, 'CanopyBlob');
  initMetadataForObject(Solace3DParts, 'Solace3DParts');
  initMetadataForClass(Meadow3DState, 'Meadow3DState', Meadow3DState);
  initMetadataForClass(WalkWaypoint, 'WalkWaypoint');
  initMetadataForClass(WalkPose, 'WalkPose');
  initMetadataForCompanion(Companion_10);
  initMetadataForClass(Meadow3DSceneRenderer, 'Meadow3DSceneRenderer', Meadow3DSceneRenderer);
  initMetadataForClass(TreeAppleHit, 'TreeAppleHit');
  initMetadataForClass(AppleTree3DSceneRenderer, 'AppleTree3DSceneRenderer', AppleTree3DSceneRenderer);
  initMetadataForClass(Companion_11, 'Companion');
  initMetadataForClass(Decor, 'Decor');
  initMetadataForClass(ShopItem3DSceneRenderer, 'ShopItem3DSceneRenderer', ShopItem3DSceneRenderer);
  initMetadataForClass(FocusSession, 'FocusSession');
  initMetadataForCompanion(Companion_12);
  initMetadataForClass(MoodOption, 'MoodOption', VOID, Enum);
  initMetadataForCompanion(Companion_13);
  initMetadataForClass(CompanionType, 'CompanionType', VOID, Enum);
  initMetadataForCompanion(Companion_14);
  initMetadataForClass(DecorItem, 'DecorItem', VOID, Enum);
  initMetadataForCompanion(Companion_15);
  initMetadataForClass(Calendar, 'Calendar', Calendar);
  initMetadataForObject(Matrix, 'Matrix');
  initMetadataForObject(GLES20, 'GLES20');
  initMetadataForCompanion(Companion_16);
  initMetadataForClass(ByteOrder, 'ByteOrder', ByteOrder);
  initMetadataForCompanion(Companion_17);
  initMetadataForClass(ByteBuffer, 'ByteBuffer');
  initMetadataForClass(FloatBuffer, 'FloatBuffer');
  initMetadataForClass(ShortBuffer, 'ShortBuffer');
  initMetadataForClass(Color, 'Color');
  //endregion
  function CharSequence() {
  }
  function Number_0() {
  }
  function toList(_this__u8e3s4) {
    switch (_this__u8e3s4.length) {
      case 0:
        return emptyList();
      case 1:
        return listOf(_this__u8e3s4[0]);
      default:
        return toMutableList(_this__u8e3s4);
    }
  }
  function contains(_this__u8e3s4, element) {
    return indexOf(_this__u8e3s4, element) >= 0;
  }
  function take(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      // Inline function 'kotlin.collections.take.<anonymous>' call
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    if (n === 0)
      return emptyList();
    if (n >= _this__u8e3s4.length)
      return toList(_this__u8e3s4);
    if (n === 1)
      return listOf(_this__u8e3s4[0]);
    var count = 0;
    var list = ArrayList_init_$Create$_0(n);
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    $l$loop: while (inductionVariable < last) {
      var item = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      list.add_utx5q5_k$(item);
      count = count + 1 | 0;
      if (count === n)
        break $l$loop;
    }
    return list;
  }
  function indexOf(_this__u8e3s4, element) {
    if (element == null) {
      var inductionVariable = 0;
      var last = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (_this__u8e3s4[index] == null) {
            return index;
          }
        }
         while (inductionVariable <= last);
    } else {
      var inductionVariable_0 = 0;
      var last_0 = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable_0 <= last_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals(element, _this__u8e3s4[index_0])) {
            return index_0;
          }
        }
         while (inductionVariable_0 <= last_0);
    }
    return -1;
  }
  function toMutableList(_this__u8e3s4) {
    return ArrayList_init_$Create$_1(asCollection(_this__u8e3s4));
  }
  function toSet(_this__u8e3s4) {
    switch (_this__u8e3s4.length) {
      case 0:
        return emptySet();
      case 1:
        return setOf(_this__u8e3s4[0]);
      default:
        return toCollection(_this__u8e3s4, LinkedHashSet_init_$Create$_0(mapCapacity(_this__u8e3s4.length)));
    }
  }
  function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function toCollection(_this__u8e3s4, destination) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var item = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      destination.add_utx5q5_k$(item);
    }
    return destination;
  }
  function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.append_jgojdo_k$(prefix);
    var count = 0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    $l$loop: while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      count = count + 1 | 0;
      if (count > 1) {
        buffer.append_jgojdo_k$(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.append_jgojdo_k$(truncated);
    }
    buffer.append_jgojdo_k$(postfix);
    return buffer;
  }
  function getOrNull(_this__u8e3s4, index) {
    return (0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false) ? _this__u8e3s4[index] : null;
  }
  function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo_0(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.append_jgojdo_k$(prefix);
    var count = 0;
    var _iterator__ex2g4s = _this__u8e3s4.iterator_jk1svi_k$();
    $l$loop: while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      count = count + 1 | 0;
      if (count > 1) {
        buffer.append_jgojdo_k$(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.append_jgojdo_k$(truncated);
    }
    buffer.append_jgojdo_k$(postfix);
    return buffer;
  }
  function toFloatArray(_this__u8e3s4) {
    var result = new Float32Array(_this__u8e3s4.get_size_woubt6_k$());
    var index = 0;
    var _iterator__ex2g4s = _this__u8e3s4.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      result[_unary__edvuaz] = element;
    }
    return result;
  }
  function toShortArray(_this__u8e3s4) {
    var result = new Int16Array(_this__u8e3s4.get_size_woubt6_k$());
    var index = 0;
    var _iterator__ex2g4s = _this__u8e3s4.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      result[_unary__edvuaz] = element;
    }
    return result;
  }
  function first(_this__u8e3s4) {
    if (_this__u8e3s4.isEmpty_y1axqb_k$())
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    return _this__u8e3s4.get_c1px32_k$(0);
  }
  function getOrNull_0(_this__u8e3s4, index) {
    return (0 <= index ? index < _this__u8e3s4.get_size_woubt6_k$() : false) ? _this__u8e3s4.get_c1px32_k$(index) : null;
  }
  function takeLast(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      // Inline function 'kotlin.collections.takeLast.<anonymous>' call
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    if (n === 0)
      return emptyList();
    var size = _this__u8e3s4.get_size_woubt6_k$();
    if (n >= size)
      return toList_0(_this__u8e3s4);
    if (n === 1)
      return listOf(last(_this__u8e3s4));
    var list = ArrayList_init_$Create$_0(n);
    if (isInterface(_this__u8e3s4, RandomAccess)) {
      var inductionVariable = size - n | 0;
      if (inductionVariable < size)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          list.add_utx5q5_k$(_this__u8e3s4.get_c1px32_k$(index));
        }
         while (inductionVariable < size);
    } else {
      // Inline function 'kotlin.collections.iterator' call
      var _iterator__ex2g4s = _this__u8e3s4.listIterator_70e65o_k$(size - n | 0);
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var item = _iterator__ex2g4s.next_20eer_k$();
        list.add_utx5q5_k$(item);
      }
    }
    return list;
  }
  function toList_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      var tmp;
      switch (_this__u8e3s4.get_size_woubt6_k$()) {
        case 0:
          tmp = emptyList();
          break;
        case 1:
          var tmp_0;
          if (isInterface(_this__u8e3s4, KtList)) {
            tmp_0 = _this__u8e3s4.get_c1px32_k$(0);
          } else {
            tmp_0 = _this__u8e3s4.iterator_jk1svi_k$().next_20eer_k$();
          }

          tmp = listOf(tmp_0);
          break;
        default:
          tmp = toMutableList_0(_this__u8e3s4);
          break;
      }
      return tmp;
    }
    return optimizeReadOnlyList(toMutableList_1(_this__u8e3s4));
  }
  function last(_this__u8e3s4) {
    if (_this__u8e3s4.isEmpty_y1axqb_k$())
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    return _this__u8e3s4.get_c1px32_k$(get_lastIndex(_this__u8e3s4));
  }
  function toMutableList_0(_this__u8e3s4) {
    return ArrayList_init_$Create$_1(_this__u8e3s4);
  }
  function toMutableList_1(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection))
      return toMutableList_0(_this__u8e3s4);
    return toCollection_0(_this__u8e3s4, ArrayList_init_$Create$());
  }
  function toCollection_0(_this__u8e3s4, destination) {
    var _iterator__ex2g4s = _this__u8e3s4.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var item = _iterator__ex2g4s.next_20eer_k$();
      destination.add_utx5q5_k$(item);
    }
    return destination;
  }
  function coerceAtLeast(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function coerceAtLeast_0(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function coerceIn(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function coerceAtMost(_this__u8e3s4, maximumValue) {
    return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
  }
  function coerceIn_0(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function coerceAtLeast_1(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function coerceAtMost_0(_this__u8e3s4, maximumValue) {
    return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
  }
  function _Char___init__impl__6a9atx(value) {
    return value;
  }
  function _get_value__a43j40($this) {
    return $this;
  }
  function toString($this) {
    // Inline function 'kotlin.js.unsafeCast' call
    return String.fromCharCode(_get_value__a43j40($this));
  }
  function Char() {
  }
  function KtList() {
  }
  function Collection() {
  }
  function Entry() {
  }
  function KtMap() {
  }
  function KtSet() {
  }
  function Companion() {
  }
  var Companion_instance;
  function Companion_getInstance() {
    return Companion_instance;
  }
  function Enum(name, ordinal) {
    this.name_1 = name;
    this.ordinal_1 = ordinal;
  }
  protoOf(Enum).compareTo_30rs7w_k$ = function (other) {
    return compareTo(this.ordinal_1, other.ordinal_1);
  };
  protoOf(Enum).compareTo_hpufkf_k$ = function (other) {
    return this.compareTo_30rs7w_k$(other instanceof Enum ? other : THROW_CCE());
  };
  protoOf(Enum).equals = function (other) {
    return this === other;
  };
  protoOf(Enum).hashCode = function () {
    return identityHashCode(this);
  };
  protoOf(Enum).toString = function () {
    return this.name_1;
  };
  function toString_0(_this__u8e3s4) {
    var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
    return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
  }
  function Companion_0() {
    Companion_instance_0 = this;
    this.MIN_VALUE_1 = new Long(0, -2147483648);
    this.MAX_VALUE_1 = new Long(-1, 2147483647);
    this.SIZE_BYTES_1 = 8;
    this.SIZE_BITS_1 = 64;
  }
  var Companion_instance_0;
  function Companion_getInstance_0() {
    if (Companion_instance_0 == null)
      new Companion_0();
    return Companion_instance_0;
  }
  function Long(low, high) {
    Companion_getInstance_0();
    Number_0.call(this);
    this.low_1 = low;
    this.high_1 = high;
  }
  protoOf(Long).compareTo_kvbqny_k$ = function (other) {
    return compare(this, other);
  };
  protoOf(Long).compareTo_hpufkf_k$ = function (other) {
    return this.compareTo_kvbqny_k$(other instanceof Long ? other : THROW_CCE());
  };
  protoOf(Long).plus_eydew_k$ = function (other) {
    return add(this, other);
  };
  protoOf(Long).minus_eam86m_k$ = function (other) {
    return subtract(this, other);
  };
  protoOf(Long).div_et91rl_k$ = function (other) {
    return divide(this, other);
  };
  protoOf(Long).unaryMinus_6uz0qp_k$ = function () {
    return this.inv_28kx_k$().plus_eydew_k$(new Long(1, 0));
  };
  protoOf(Long).shr_9fl3wl_k$ = function (bitCount) {
    return shiftRight(this, bitCount);
  };
  protoOf(Long).and_1dc02z_k$ = function (other) {
    return new Long(this.low_1 & other.low_1, this.high_1 & other.high_1);
  };
  protoOf(Long).inv_28kx_k$ = function () {
    return new Long(~this.low_1, ~this.high_1);
  };
  protoOf(Long).toInt_1tsl84_k$ = function () {
    return this.low_1;
  };
  protoOf(Long).toFloat_jhbgwv_k$ = function () {
    return this.toDouble_ygsx0s_k$();
  };
  protoOf(Long).toDouble_ygsx0s_k$ = function () {
    return toNumber(this);
  };
  protoOf(Long).toString = function () {
    return toStringImpl(this, 10);
  };
  protoOf(Long).equals = function (other) {
    var tmp;
    if (other instanceof Long) {
      tmp = equalsLong(this, other);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Long).hashCode = function () {
    return hashCode_0(this);
  };
  protoOf(Long).valueOf = function () {
    return this.toDouble_ygsx0s_k$();
  };
  function implement(interfaces) {
    var maxSize = 1;
    var masks = [];
    var inductionVariable = 0;
    var last = interfaces.length;
    while (inductionVariable < last) {
      var i = interfaces[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var currentSize = maxSize;
      var tmp0_elvis_lhs = i.prototype.$imask$;
      var imask = tmp0_elvis_lhs == null ? i.$imask$ : tmp0_elvis_lhs;
      if (!(imask == null)) {
        masks.push(imask);
        currentSize = imask.length;
      }
      var iid = i.$metadata$.iid;
      var tmp;
      if (iid == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.js.implement.<anonymous>' call
        tmp = bitMaskWith(iid);
      }
      var iidImask = tmp;
      if (!(iidImask == null)) {
        masks.push(iidImask);
        currentSize = Math.max(currentSize, iidImask.length);
      }
      if (currentSize > maxSize) {
        maxSize = currentSize;
      }
    }
    return compositeBitMask(maxSize, masks);
  }
  function bitMaskWith(activeBit) {
    var numberIndex = activeBit >> 5;
    var intArray = new Int32Array(numberIndex + 1 | 0);
    var positionInNumber = activeBit & 31;
    var numberWithSettledBit = 1 << positionInNumber;
    intArray[numberIndex] = intArray[numberIndex] | numberWithSettledBit;
    return intArray;
  }
  function compositeBitMask(capacity, masks) {
    var tmp = 0;
    var tmp_0 = new Int32Array(capacity);
    while (tmp < capacity) {
      var tmp_1 = tmp;
      var result = 0;
      var inductionVariable = 0;
      var last = masks.length;
      while (inductionVariable < last) {
        var mask = masks[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        if (tmp_1 < mask.length) {
          result = result | mask[tmp_1];
        }
      }
      tmp_0[tmp_1] = result;
      tmp = tmp + 1 | 0;
    }
    return tmp_0;
  }
  function isBitSet(_this__u8e3s4, possibleActiveBit) {
    var numberIndex = possibleActiveBit >> 5;
    if (numberIndex > _this__u8e3s4.length)
      return false;
    var positionInNumber = possibleActiveBit & 31;
    var numberWithSettledBit = 1 << positionInNumber;
    return !((_this__u8e3s4[numberIndex] & numberWithSettledBit) === 0);
  }
  function fillArrayVal(array, initValue) {
    var inductionVariable = 0;
    var last = array.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        array[i] = initValue;
      }
       while (!(i === last));
    return array;
  }
  function arrayIterator(array) {
    return new arrayIterator$1(array);
  }
  function arrayIterator$1($array) {
    this.$array_1 = $array;
    this.index_1 = 0;
  }
  protoOf(arrayIterator$1).hasNext_bitz1p_k$ = function () {
    return !(this.index_1 === this.$array_1.length);
  };
  protoOf(arrayIterator$1).next_20eer_k$ = function () {
    var tmp;
    if (!(this.index_1 === this.$array_1.length)) {
      var _unary__edvuaz = this.index_1;
      this.index_1 = _unary__edvuaz + 1 | 0;
      tmp = this.$array_1[_unary__edvuaz];
    } else {
      throw NoSuchElementException_init_$Create$_0('' + this.index_1);
    }
    return tmp;
  };
  function get_buf() {
    _init_properties_bitUtils_kt__nfcg4k();
    return buf;
  }
  var buf;
  function get_bufFloat64() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufFloat64;
  }
  var bufFloat64;
  var bufFloat32;
  function get_bufInt32() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufInt32;
  }
  var bufInt32;
  function get_lowIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return lowIndex;
  }
  var lowIndex;
  function get_highIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return highIndex;
  }
  var highIndex;
  function getNumberHashCode(obj) {
    _init_properties_bitUtils_kt__nfcg4k();
    // Inline function 'kotlin.js.jsBitwiseOr' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    if ((obj | 0) === obj) {
      return numberToInt(obj);
    }
    get_bufFloat64()[0] = obj;
    return imul(get_bufInt32()[get_highIndex()], 31) + get_bufInt32()[get_lowIndex()] | 0;
  }
  var properties_initialized_bitUtils_kt_i2bo3e;
  function _init_properties_bitUtils_kt__nfcg4k() {
    if (!properties_initialized_bitUtils_kt_i2bo3e) {
      properties_initialized_bitUtils_kt_i2bo3e = true;
      buf = new ArrayBuffer(8);
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat64 = new Float64Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat32 = new Float32Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufInt32 = new Int32Array(get_buf());
      // Inline function 'kotlin.run' call
      // Inline function 'kotlin.js.lowIndex.<anonymous>' call
      get_bufFloat64()[0] = -1.0;
      lowIndex = !(get_bufInt32()[0] === 0) ? 1 : 0;
      highIndex = 1 - get_lowIndex() | 0;
    }
  }
  function arrayToString(array) {
    return joinToString(array, ', ', '[', ']', VOID, VOID, arrayToString$lambda);
  }
  function arrayToString$lambda(it) {
    return toString_1(it);
  }
  function compareTo(a, b) {
    var tmp;
    switch (typeof a) {
      case 'number':
        var tmp_0;
        if (typeof b === 'number') {
          tmp_0 = doubleCompareTo(a, b);
        } else {
          if (b instanceof Long) {
            tmp_0 = doubleCompareTo(a, b.toDouble_ygsx0s_k$());
          } else {
            tmp_0 = primitiveCompareTo(a, b);
          }
        }

        tmp = tmp_0;
        break;
      case 'string':
      case 'boolean':
        tmp = primitiveCompareTo(a, b);
        break;
      default:
        tmp = compareToDoNotIntrinsicify(a, b);
        break;
    }
    return tmp;
  }
  function doubleCompareTo(a, b) {
    var tmp;
    if (a < b) {
      tmp = -1;
    } else if (a > b) {
      tmp = 1;
    } else if (a === b) {
      var tmp_0;
      if (a !== 0) {
        tmp_0 = 0;
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var ia = 1 / a;
        var tmp_1;
        // Inline function 'kotlin.js.asDynamic' call
        if (ia === 1 / b) {
          tmp_1 = 0;
        } else {
          if (ia < 0) {
            tmp_1 = -1;
          } else {
            tmp_1 = 1;
          }
        }
        tmp_0 = tmp_1;
      }
      tmp = tmp_0;
    } else if (a !== a) {
      tmp = b !== b ? 0 : 1;
    } else {
      tmp = -1;
    }
    return tmp;
  }
  function primitiveCompareTo(a, b) {
    return a < b ? -1 : a > b ? 1 : 0;
  }
  function compareToDoNotIntrinsicify(a, b) {
    return a.compareTo_hpufkf_k$(b);
  }
  function identityHashCode(obj) {
    return getObjectHashCode(obj);
  }
  function getObjectHashCode(obj) {
    // Inline function 'kotlin.js.jsIn' call
    if (!('kotlinHashCodeValue$' in obj)) {
      var hash = calculateRandomHash();
      var descriptor = new Object();
      descriptor.value = hash;
      descriptor.enumerable = false;
      Object.defineProperty(obj, 'kotlinHashCodeValue$', descriptor);
    }
    // Inline function 'kotlin.js.unsafeCast' call
    return obj['kotlinHashCodeValue$'];
  }
  function calculateRandomHash() {
    // Inline function 'kotlin.js.jsBitwiseOr' call
    return Math.random() * 4.294967296E9 | 0;
  }
  function toString_1(o) {
    var tmp;
    if (o == null) {
      tmp = 'null';
    } else if (isArrayish(o)) {
      tmp = '[...]';
    } else if (!(typeof o.toString === 'function')) {
      tmp = anyToString(o);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = o.toString();
    }
    return tmp;
  }
  function defineProp(obj, name, getter, setter) {
    return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter});
  }
  function objectCreate(proto) {
    proto = proto === VOID ? null : proto;
    return Object.create(proto);
  }
  function anyToString(o) {
    return Object.prototype.toString.call(o);
  }
  function hashCode(obj) {
    if (obj == null)
      return 0;
    var typeOf = typeof obj;
    var tmp;
    switch (typeOf) {
      case 'object':
        tmp = 'function' === typeof obj.hashCode ? obj.hashCode() : getObjectHashCode(obj);
        break;
      case 'function':
        tmp = getObjectHashCode(obj);
        break;
      case 'number':
        tmp = getNumberHashCode(obj);
        break;
      case 'boolean':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBooleanHashCode(obj);
        break;
      case 'string':
        tmp = getStringHashCode(String(obj));
        break;
      case 'bigint':
        tmp = getBigIntHashCode(obj);
        break;
      case 'symbol':
        tmp = getSymbolHashCode(obj);
        break;
      default:
        tmp = function () {
          throw new Error('Unexpected typeof `' + typeOf + '`');
        }();
        break;
    }
    return tmp;
  }
  function getBooleanHashCode(value) {
    return value ? 1231 : 1237;
  }
  function getStringHashCode(str) {
    var hash = 0;
    var length = str.length;
    var inductionVariable = 0;
    var last = length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        var code = str.charCodeAt(i);
        hash = imul(hash, 31) + code | 0;
      }
       while (!(i === last));
    return hash;
  }
  function getBigIntHashCode(value) {
    var shiftNumber = BigInt(32);
    var MASK = BigInt(4.294967295E9);
    var bigNumber = value < 0 ? -value : value;
    var hashCode = 0;
    var signum = value < 0 ? -1 : 1;
    while (bigNumber != 0) {
      // Inline function 'kotlin.js.unsafeCast' call
      var chunk = Number(bigNumber & MASK);
      hashCode = imul(31, hashCode) + chunk | 0;
      bigNumber = bigNumber >> shiftNumber;
    }
    return imul(hashCode, signum);
  }
  function getSymbolHashCode(value) {
    var hashCodeMap = symbolIsSharable(value) ? getSymbolMap() : getSymbolWeakMap();
    var cachedHashCode = hashCodeMap.get(value);
    if (cachedHashCode !== VOID)
      return cachedHashCode;
    var hash = calculateRandomHash();
    hashCodeMap.set(value, hash);
    return hash;
  }
  function symbolIsSharable(symbol) {
    return Symbol.keyFor(symbol) != VOID;
  }
  function getSymbolMap() {
    if (symbolMap === VOID) {
      symbolMap = new Map();
    }
    return symbolMap;
  }
  function getSymbolWeakMap() {
    if (symbolWeakMap === VOID) {
      symbolWeakMap = new WeakMap();
    }
    return symbolWeakMap;
  }
  var symbolMap;
  var symbolWeakMap;
  function equals(obj1, obj2) {
    if (obj1 == null) {
      return obj2 == null;
    }
    if (obj2 == null) {
      return false;
    }
    if (typeof obj1 === 'object' && typeof obj1.equals === 'function') {
      return obj1.equals(obj2);
    }
    if (obj1 !== obj1) {
      return obj2 !== obj2;
    }
    if (typeof obj1 === 'number' && typeof obj2 === 'number') {
      var tmp;
      if (obj1 === obj2) {
        var tmp_0;
        if (obj1 !== 0) {
          tmp_0 = true;
        } else {
          // Inline function 'kotlin.js.asDynamic' call
          var tmp_1 = 1 / obj1;
          // Inline function 'kotlin.js.asDynamic' call
          tmp_0 = tmp_1 === 1 / obj2;
        }
        tmp = tmp_0;
      } else {
        tmp = false;
      }
      return tmp;
    }
    return obj1 === obj2;
  }
  function unboxIntrinsic(x) {
    var message = 'Should be lowered';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  function captureStack(instance, constructorFunction) {
    if (Error.captureStackTrace != null) {
      Error.captureStackTrace(instance, constructorFunction);
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      instance.stack = (new Error()).stack;
    }
  }
  function protoOf(constructor) {
    return constructor.prototype;
  }
  function extendThrowable(this_, message, cause) {
    Error.call(this_);
    setPropertiesToThrowableInstance(this_, message, cause);
  }
  function setPropertiesToThrowableInstance(this_, message, cause) {
    var errorInfo = calculateErrorInfo(Object.getPrototypeOf(this_));
    if ((errorInfo & 1) === 0) {
      var tmp;
      if (message == null) {
        var tmp_0;
        if (!(message === null)) {
          var tmp1_elvis_lhs = cause == null ? null : cause.toString();
          tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
        } else {
          tmp_0 = VOID;
        }
        tmp = tmp_0;
      } else {
        tmp = message;
      }
      this_.message = tmp;
    }
    if ((errorInfo & 2) === 0) {
      this_.cause = cause;
    }
    this_.name = Object.getPrototypeOf(this_).constructor.name;
  }
  function ensureNotNull(v) {
    var tmp;
    if (v == null) {
      THROW_NPE();
    } else {
      tmp = v;
    }
    return tmp;
  }
  function THROW_NPE() {
    throw NullPointerException_init_$Create$();
  }
  function noWhenBranchMatchedException() {
    throw NoWhenBranchMatchedException_init_$Create$();
  }
  function THROW_CCE() {
    throw ClassCastException_init_$Create$();
  }
  function get_ZERO() {
    _init_properties_longJs_kt__elc2w5();
    return ZERO;
  }
  var ZERO;
  function get_ONE() {
    _init_properties_longJs_kt__elc2w5();
    return ONE;
  }
  var ONE;
  function get_NEG_ONE() {
    _init_properties_longJs_kt__elc2w5();
    return NEG_ONE;
  }
  var NEG_ONE;
  function get_MAX_VALUE() {
    _init_properties_longJs_kt__elc2w5();
    return MAX_VALUE;
  }
  var MAX_VALUE;
  function get_MIN_VALUE() {
    _init_properties_longJs_kt__elc2w5();
    return MIN_VALUE;
  }
  var MIN_VALUE;
  function get_TWO_PWR_24_() {
    _init_properties_longJs_kt__elc2w5();
    return TWO_PWR_24_;
  }
  var TWO_PWR_24_;
  function compare(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    if (equalsLong(_this__u8e3s4, other)) {
      return 0;
    }
    var thisNeg = isNegative(_this__u8e3s4);
    var otherNeg = isNegative(other);
    return thisNeg && !otherNeg ? -1 : !thisNeg && otherNeg ? 1 : isNegative(subtract(_this__u8e3s4, other)) ? -1 : 1;
  }
  function add(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    var a48 = _this__u8e3s4.high_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.high_1 & 65535;
    var a16 = _this__u8e3s4.low_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.low_1 & 65535;
    var b48 = other.high_1 >>> 16 | 0;
    var b32 = other.high_1 & 65535;
    var b16 = other.low_1 >>> 16 | 0;
    var b00 = other.low_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + (a00 + b00 | 0) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + (a16 + b16 | 0) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + (a32 + b32 | 0) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (a48 + b48 | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function subtract(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    return add(_this__u8e3s4, other.unaryMinus_6uz0qp_k$());
  }
  function multiply(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    } else if (isZero(other)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      return isOdd(other) ? get_MIN_VALUE() : get_ZERO();
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return isOdd(_this__u8e3s4) ? get_MIN_VALUE() : get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = multiply(negate(_this__u8e3s4), negate(other));
      } else {
        tmp = negate(multiply(negate(_this__u8e3s4), other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(multiply(_this__u8e3s4, negate(other)));
    }
    if (lessThan(_this__u8e3s4, get_TWO_PWR_24_()) && lessThan(other, get_TWO_PWR_24_())) {
      return fromNumber(toNumber(_this__u8e3s4) * toNumber(other));
    }
    var a48 = _this__u8e3s4.high_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.high_1 & 65535;
    var a16 = _this__u8e3s4.low_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.low_1 & 65535;
    var b48 = other.high_1 >>> 16 | 0;
    var b32 = other.high_1 & 65535;
    var b16 = other.low_1 >>> 16 | 0;
    var b00 = other.low_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + imul(a00, b00) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + imul(a16, b00) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c16 = c16 + imul(a00, b16) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + imul(a32, b00) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a16, b16) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a00, b32) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (((imul(a48, b00) + imul(a32, b16) | 0) + imul(a16, b32) | 0) + imul(a00, b48) | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function divide(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    if (isZero(other)) {
      throw Exception_init_$Create$_0('division by zero');
    } else if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      if (equalsLong(other, get_ONE()) || equalsLong(other, get_NEG_ONE())) {
        return get_MIN_VALUE();
      } else if (equalsLong(other, get_MIN_VALUE())) {
        return get_ONE();
      } else {
        var halfThis = shiftRight(_this__u8e3s4, 1);
        var approx = shiftLeft(halfThis.div_et91rl_k$(other), 1);
        if (equalsLong(approx, get_ZERO())) {
          return isNegative(other) ? get_ONE() : get_NEG_ONE();
        } else {
          var rem = subtract(_this__u8e3s4, multiply(other, approx));
          return add(approx, rem.div_et91rl_k$(other));
        }
      }
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = negate(_this__u8e3s4).div_et91rl_k$(negate(other));
      } else {
        tmp = negate(negate(_this__u8e3s4).div_et91rl_k$(other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(_this__u8e3s4.div_et91rl_k$(negate(other)));
    }
    var res = get_ZERO();
    var rem_0 = _this__u8e3s4;
    while (greaterThanOrEqual(rem_0, other)) {
      var approxDouble = toNumber(rem_0) / toNumber(other);
      var approx2 = Math.max(1.0, Math.floor(approxDouble));
      var log2 = Math.ceil(Math.log(approx2) / Math.LN2);
      var delta = log2 <= 48 ? 1.0 : Math.pow(2.0, log2 - 48);
      var approxRes = fromNumber(approx2);
      var approxRem = multiply(approxRes, other);
      while (isNegative(approxRem) || greaterThan(approxRem, rem_0)) {
        approx2 = approx2 - delta;
        approxRes = fromNumber(approx2);
        approxRem = multiply(approxRes, other);
      }
      if (isZero(approxRes)) {
        approxRes = get_ONE();
      }
      res = add(res, approxRes);
      rem_0 = subtract(rem_0, approxRem);
    }
    return res;
  }
  function shiftLeft(_this__u8e3s4, numBits) {
    _init_properties_longJs_kt__elc2w5();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.low_1 << numBits_0, _this__u8e3s4.high_1 << numBits_0 | (_this__u8e3s4.low_1 >>> (32 - numBits_0 | 0) | 0));
      } else {
        return new Long(0, _this__u8e3s4.low_1 << (numBits_0 - 32 | 0));
      }
    }
  }
  function shiftRight(_this__u8e3s4, numBits) {
    _init_properties_longJs_kt__elc2w5();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.low_1 >>> numBits_0 | 0 | _this__u8e3s4.high_1 << (32 - numBits_0 | 0), _this__u8e3s4.high_1 >> numBits_0);
      } else {
        return new Long(_this__u8e3s4.high_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.high_1 >= 0 ? 0 : -1);
      }
    }
  }
  function toNumber(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.high_1 * 4.294967296E9 + getLowBitsUnsigned(_this__u8e3s4);
  }
  function toStringImpl(_this__u8e3s4, radix) {
    _init_properties_longJs_kt__elc2w5();
    if (radix < 2 || 36 < radix) {
      throw Exception_init_$Create$_0('radix out of range: ' + radix);
    }
    if (isZero(_this__u8e3s4)) {
      return '0';
    }
    if (isNegative(_this__u8e3s4)) {
      if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
        var radixLong = fromInt(radix);
        var div = _this__u8e3s4.div_et91rl_k$(radixLong);
        var rem = subtract(multiply(div, radixLong), _this__u8e3s4).toInt_1tsl84_k$();
        var tmp = toStringImpl(div, radix);
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        return tmp + rem.toString(radix);
      } else {
        return '-' + toStringImpl(negate(_this__u8e3s4), radix);
      }
    }
    var digitsPerTime = radix === 2 ? 31 : radix <= 10 ? 9 : radix <= 21 ? 7 : radix <= 35 ? 6 : 5;
    var radixToPower = fromNumber(Math.pow(radix, digitsPerTime));
    var rem_0 = _this__u8e3s4;
    var result = '';
    while (true) {
      var remDiv = rem_0.div_et91rl_k$(radixToPower);
      var intval = subtract(rem_0, multiply(remDiv, radixToPower)).toInt_1tsl84_k$();
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var digits = intval.toString(radix);
      rem_0 = remDiv;
      if (isZero(rem_0)) {
        return digits + result;
      } else {
        while (digits.length < digitsPerTime) {
          digits = '0' + digits;
        }
        result = digits + result;
      }
    }
  }
  function equalsLong(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.high_1 === other.high_1 && _this__u8e3s4.low_1 === other.low_1;
  }
  function hashCode_0(l) {
    _init_properties_longJs_kt__elc2w5();
    return l.low_1 ^ l.high_1;
  }
  function fromInt(value) {
    _init_properties_longJs_kt__elc2w5();
    return new Long(value, value < 0 ? -1 : 0);
  }
  function isNegative(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.high_1 < 0;
  }
  function isZero(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.high_1 === 0 && _this__u8e3s4.low_1 === 0;
  }
  function isOdd(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return (_this__u8e3s4.low_1 & 1) === 1;
  }
  function negate(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.unaryMinus_6uz0qp_k$();
  }
  function lessThan(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    return compare(_this__u8e3s4, other) < 0;
  }
  function fromNumber(value) {
    _init_properties_longJs_kt__elc2w5();
    if (isNaN_0(value)) {
      return get_ZERO();
    } else if (value <= -9.223372036854776E18) {
      return get_MIN_VALUE();
    } else if (value + 1 >= 9.223372036854776E18) {
      return get_MAX_VALUE();
    } else if (value < 0) {
      return negate(fromNumber(-value));
    } else {
      var twoPwr32 = 4.294967296E9;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp = value % twoPwr32 | 0;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp$ret$1 = value / twoPwr32 | 0;
      return new Long(tmp, tmp$ret$1);
    }
  }
  function greaterThan(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    return compare(_this__u8e3s4, other) > 0;
  }
  function greaterThanOrEqual(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    return compare(_this__u8e3s4, other) >= 0;
  }
  function getLowBitsUnsigned(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.low_1 >= 0 ? _this__u8e3s4.low_1 : 4.294967296E9 + _this__u8e3s4.low_1;
  }
  var properties_initialized_longJs_kt_4syf89;
  function _init_properties_longJs_kt__elc2w5() {
    if (!properties_initialized_longJs_kt_4syf89) {
      properties_initialized_longJs_kt_4syf89 = true;
      ZERO = fromInt(0);
      ONE = fromInt(1);
      NEG_ONE = fromInt(-1);
      MAX_VALUE = new Long(-1, 2147483647);
      MIN_VALUE = new Long(0, -2147483648);
      TWO_PWR_24_ = fromInt(16777216);
    }
  }
  function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
    var undef = VOID;
    var iid = kind === 'interface' ? generateInterfaceId() : VOID;
    return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor, iid: iid};
  }
  function generateInterfaceId() {
    if (globalInterfaceId === VOID) {
      globalInterfaceId = 0;
    }
    // Inline function 'kotlin.js.unsafeCast' call
    globalInterfaceId = globalInterfaceId + 1 | 0;
    // Inline function 'kotlin.js.unsafeCast' call
    return globalInterfaceId;
  }
  var globalInterfaceId;
  function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    if (!(parent == null)) {
      ctor.prototype = Object.create(parent.prototype);
      ctor.prototype.constructor = ctor;
    }
    var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
    ctor.$metadata$ = metadata;
    if (!(interfaces == null)) {
      var receiver = !equals(metadata.iid, VOID) ? ctor : ctor.prototype;
      receiver.$imask$ = implement(interfaces);
    }
  }
  function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'class';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'object';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForInterface(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'interface';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
    initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function numberToInt(a) {
    var tmp;
    if (a instanceof Long) {
      tmp = a.toInt_1tsl84_k$();
    } else {
      tmp = doubleToInt(a);
    }
    return tmp;
  }
  function doubleToInt(a) {
    var tmp;
    if (a > 2147483647) {
      tmp = 2147483647;
    } else if (a < -2147483648) {
      tmp = -2147483648;
    } else {
      // Inline function 'kotlin.js.jsBitwiseOr' call
      tmp = a | 0;
    }
    return tmp;
  }
  function toShort(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return a << 16 >> 16;
  }
  function numberToLong(a) {
    var tmp;
    if (a instanceof Long) {
      tmp = a;
    } else {
      tmp = fromNumber(a);
    }
    return tmp;
  }
  function toLong(a) {
    return fromInt(a);
  }
  function numberRangeToNumber(start, endInclusive) {
    return new IntRange(start, endInclusive);
  }
  function get_propertyRefClassMetadataCache() {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return propertyRefClassMetadataCache;
  }
  var propertyRefClassMetadataCache;
  function metadataObject() {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return createMetadata('class', VOID, VOID, VOID, VOID, VOID);
  }
  function getPropertyCallableRef(name, paramCount, superType, getter, setter) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    getter.get = getter;
    getter.set = setter;
    getter.callableName = name;
    // Inline function 'kotlin.js.unsafeCast' call
    return getPropertyRefClass(getter, getKPropMetadata(paramCount, setter), getInterfaceMaskFor(getter, superType));
  }
  function getPropertyRefClass(obj, metadata, imask) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    obj.$metadata$ = metadata;
    obj.constructor = obj;
    obj.$imask$ = imask;
    return obj;
  }
  function getKPropMetadata(paramCount, setter) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return get_propertyRefClassMetadataCache()[paramCount][setter == null ? 0 : 1];
  }
  function getInterfaceMaskFor(obj, superType) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    var tmp0_elvis_lhs = obj.$imask$;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$2 = [superType];
      tmp = implement(tmp$ret$2);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  var properties_initialized_reflectRuntime_kt_inkhwd;
  function _init_properties_reflectRuntime_kt__5r4uu3() {
    if (!properties_initialized_reflectRuntime_kt_inkhwd) {
      properties_initialized_reflectRuntime_kt_inkhwd = true;
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp = [metadataObject(), metadataObject()];
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_0 = [metadataObject(), metadataObject()];
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      propertyRefClassMetadataCache = [tmp, tmp_0, [metadataObject(), metadataObject()]];
    }
  }
  function isArrayish(o) {
    return isJsArray(o) || isView(o);
  }
  function isJsArray(obj) {
    // Inline function 'kotlin.js.unsafeCast' call
    return Array.isArray(obj);
  }
  function isInterface(obj, iface) {
    return isInterfaceImpl(obj, iface.$metadata$.iid);
  }
  function isInterfaceImpl(obj, iface) {
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp0_elvis_lhs = obj.$imask$;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var mask = tmp;
    return isBitSet(mask, iface);
  }
  function isArray(obj) {
    var tmp;
    if (isJsArray(obj)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = !obj.$type$;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function isCharSequence(value) {
    return typeof value === 'string' || isInterface(value, CharSequence);
  }
  function calculateErrorInfo(proto) {
    var tmp0_safe_receiver = proto.constructor;
    var metadata = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.$metadata$;
    var tmp2_safe_receiver = metadata == null ? null : metadata.errorInfo;
    if (tmp2_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp2_safe_receiver;
    }
    var result = 0;
    if (hasProp(proto, 'message'))
      result = result | 1;
    if (hasProp(proto, 'cause'))
      result = result | 2;
    if (!(result === 3)) {
      var parentProto = getPrototypeOf(proto);
      if (parentProto != Error.prototype) {
        result = result | calculateErrorInfo(parentProto);
      }
    }
    if (!(metadata == null)) {
      metadata.errorInfo = result;
    }
    return result;
  }
  function hasProp(proto, propName) {
    return proto.hasOwnProperty(propName);
  }
  function getPrototypeOf(obj) {
    return Object.getPrototypeOf(obj);
  }
  function get_VOID() {
    _init_properties_void_kt__3zg9as();
    return VOID;
  }
  var VOID;
  var properties_initialized_void_kt_e4ret2;
  function _init_properties_void_kt__3zg9as() {
    if (!properties_initialized_void_kt_e4ret2) {
      properties_initialized_void_kt_e4ret2 = true;
      VOID = void 0;
    }
  }
  function fill(_this__u8e3s4, element, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
    Companion_instance_3.checkRangeIndexes_mmy49x_k$(fromIndex, toIndex, _this__u8e3s4.length);
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(element, fromIndex, toIndex);
  }
  function asList(_this__u8e3s4) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return new ArrayList(_this__u8e3s4);
  }
  function copyOf(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      // Inline function 'kotlin.collections.copyOf.<anonymous>' call
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return fillFrom(_this__u8e3s4, new Int32Array(newSize));
  }
  function copyOf_0(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      // Inline function 'kotlin.collections.copyOf.<anonymous>' call
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return arrayCopyResize(_this__u8e3s4, newSize, null);
  }
  function isNaN_0(_this__u8e3s4) {
    return !(_this__u8e3s4 === _this__u8e3s4);
  }
  function takeHighestOneBit(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 === 0) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.countLeadingZeroBits' call
      tmp = 1 << (31 - clz32(_this__u8e3s4) | 0);
    }
    return tmp;
  }
  function Unit() {
  }
  protoOf(Unit).toString = function () {
    return 'kotlin.Unit';
  };
  var Unit_instance;
  function Unit_getInstance() {
    return Unit_instance;
  }
  function collectionToArray(collection) {
    return collectionToArrayCommonImpl(collection);
  }
  function arrayCopy(source, destination, destinationOffset, startIndex, endIndex) {
    Companion_instance_3.checkRangeIndexes_mmy49x_k$(startIndex, endIndex, source.length);
    var rangeSize = endIndex - startIndex | 0;
    Companion_instance_3.checkRangeIndexes_mmy49x_k$(destinationOffset, destinationOffset + rangeSize | 0, destination.length);
    if (isView(destination) && isView(source)) {
      // Inline function 'kotlin.js.asDynamic' call
      var subrange = source.subarray(startIndex, endIndex);
      // Inline function 'kotlin.js.asDynamic' call
      destination.set(subrange, destinationOffset);
    } else {
      if (!(source === destination) || destinationOffset <= startIndex) {
        var inductionVariable = 0;
        if (inductionVariable < rangeSize)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            destination[destinationOffset + index | 0] = source[startIndex + index | 0];
          }
           while (inductionVariable < rangeSize);
      } else {
        var inductionVariable_0 = rangeSize - 1 | 0;
        if (0 <= inductionVariable_0)
          do {
            var index_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + -1 | 0;
            destination[destinationOffset + index_0 | 0] = source[startIndex + index_0 | 0];
          }
           while (0 <= inductionVariable_0);
      }
    }
  }
  function checkIndexOverflow(index) {
    if (index < 0) {
      throwIndexOverflow();
    }
    return index;
  }
  function mapCapacity(expectedSize) {
    return expectedSize;
  }
  function listOf(element) {
    return arrayListOf([element]);
  }
  function copyToArray(collection) {
    var tmp;
    // Inline function 'kotlin.js.asDynamic' call
    if (collection.toArray !== undefined) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = collection.toArray();
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = collectionToArray(collection);
    }
    return tmp;
  }
  function setOf(element) {
    return hashSetOf([element]);
  }
  function AbstractMutableCollection() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractMutableCollection).toJSON = function () {
    return this.toArray();
  };
  protoOf(AbstractMutableCollection).checkIsMutable_jn1ih0_k$ = function () {
  };
  function IteratorImpl($outer) {
    this.$this_1 = $outer;
    this.index_1 = 0;
    this.last_1 = -1;
  }
  protoOf(IteratorImpl).hasNext_bitz1p_k$ = function () {
    return this.index_1 < this.$this_1.get_size_woubt6_k$();
  };
  protoOf(IteratorImpl).next_20eer_k$ = function () {
    if (!this.hasNext_bitz1p_k$())
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.index_1;
    this.index_1 = _unary__edvuaz + 1 | 0;
    tmp.last_1 = _unary__edvuaz;
    return this.$this_1.get_c1px32_k$(this.last_1);
  };
  function ListIteratorImpl($outer, index) {
    this.$this_2 = $outer;
    IteratorImpl.call(this, $outer);
    Companion_instance_3.checkPositionIndex_w4k0on_k$(index, this.$this_2.get_size_woubt6_k$());
    this.index_1 = index;
  }
  function AbstractMutableList() {
    AbstractMutableCollection.call(this);
    this.modCount_1 = 0;
  }
  protoOf(AbstractMutableList).add_utx5q5_k$ = function (element) {
    this.checkIsMutable_jn1ih0_k$();
    this.add_dl6gt3_k$(this.get_size_woubt6_k$(), element);
    return true;
  };
  protoOf(AbstractMutableList).iterator_jk1svi_k$ = function () {
    return new IteratorImpl(this);
  };
  protoOf(AbstractMutableList).contains_aljjnj_k$ = function (element) {
    return this.indexOf_si1fv9_k$(element) >= 0;
  };
  protoOf(AbstractMutableList).indexOf_si1fv9_k$ = function (element) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var _iterator__ex2g4s = this.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var item = _iterator__ex2g4s.next_20eer_k$();
        // Inline function 'kotlin.collections.AbstractMutableList.indexOf.<anonymous>' call
        if (equals(item, element)) {
          tmp$ret$1 = index;
          break $l$block;
        }
        index = index + 1 | 0;
      }
      tmp$ret$1 = -1;
    }
    return tmp$ret$1;
  };
  protoOf(AbstractMutableList).listIterator_70e65o_k$ = function (index) {
    return new ListIteratorImpl(this, index);
  };
  protoOf(AbstractMutableList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtList) : false))
      return false;
    return Companion_instance_3.orderedEquals_jt170c_k$(this, other);
  };
  protoOf(AbstractMutableList).hashCode = function () {
    return Companion_instance_3.orderedHashCode_srkix_k$(this);
  };
  function AbstractMutableMap() {
    AbstractMap.call(this);
    this.keysView_1 = null;
    this.valuesView_1 = null;
  }
  function AbstractMutableSet() {
    AbstractMutableCollection.call(this);
  }
  protoOf(AbstractMutableSet).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtSet) : false))
      return false;
    return Companion_instance_5.setEquals_mjzluv_k$(this, other);
  };
  protoOf(AbstractMutableSet).hashCode = function () {
    return Companion_instance_5.unorderedHashCode_8c2ypq_k$(this);
  };
  function arrayOfUninitializedElements(capacity) {
    // Inline function 'kotlin.require' call
    if (!(capacity >= 0)) {
      // Inline function 'kotlin.collections.arrayOfUninitializedElements.<anonymous>' call
      var message = 'capacity must be non-negative.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    // Inline function 'kotlin.arrayOfNulls' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return fillArrayVal(Array(capacity), null);
  }
  function resetRange(_this__u8e3s4, fromIndex, toIndex) {
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(null, fromIndex, toIndex);
  }
  function copyOfUninitializedElements(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return copyOf_0(_this__u8e3s4, newSize);
  }
  function Companion_1() {
    Companion_instance_1 = this;
    var tmp = this;
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList_init_$Create$_0(0);
    // Inline function 'kotlin.collections.Companion.Empty.<anonymous>' call
    this_0.isReadOnly_1 = true;
    tmp.Empty_1 = this_0;
  }
  var Companion_instance_1;
  function Companion_getInstance_1() {
    if (Companion_instance_1 == null)
      new Companion_1();
    return Companion_instance_1;
  }
  function ArrayList_init_$Init$($this) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList_init_$Create$() {
    return ArrayList_init_$Init$(objectCreate(protoOf(ArrayList)));
  }
  function ArrayList_init_$Init$_0(initialCapacity, $this) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    // Inline function 'kotlin.require' call
    if (!(initialCapacity >= 0)) {
      // Inline function 'kotlin.collections.ArrayList.<init>.<anonymous>' call
      var message = 'Negative initial capacity: ' + initialCapacity;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function ArrayList_init_$Create$_0(initialCapacity) {
    return ArrayList_init_$Init$_0(initialCapacity, objectCreate(protoOf(ArrayList)));
  }
  function ArrayList_init_$Init$_1(elements, $this) {
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$0 = copyToArray(elements);
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList_init_$Create$_1(elements) {
    return ArrayList_init_$Init$_1(elements, objectCreate(protoOf(ArrayList)));
  }
  function rangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    // Inline function 'kotlin.collections.ArrayList.rangeCheck.<anonymous>' call
    Companion_instance_3.checkElementIndex_s0yg86_k$(index, $this.get_size_woubt6_k$());
    return index;
  }
  function insertionRangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    // Inline function 'kotlin.collections.ArrayList.insertionRangeCheck.<anonymous>' call
    Companion_instance_3.checkPositionIndex_w4k0on_k$(index, $this.get_size_woubt6_k$());
    return index;
  }
  function ArrayList(array) {
    Companion_getInstance_1();
    AbstractMutableList.call(this);
    this.array_1 = array;
    this.isReadOnly_1 = false;
  }
  protoOf(ArrayList).get_size_woubt6_k$ = function () {
    return this.array_1.length;
  };
  protoOf(ArrayList).get_c1px32_k$ = function (index) {
    var tmp = this.array_1[rangeCheck(this, index)];
    return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
  };
  protoOf(ArrayList).add_utx5q5_k$ = function (element) {
    this.checkIsMutable_jn1ih0_k$();
    // Inline function 'kotlin.js.asDynamic' call
    this.array_1.push(element);
    this.modCount_1 = this.modCount_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).add_dl6gt3_k$ = function (index, element) {
    this.checkIsMutable_jn1ih0_k$();
    // Inline function 'kotlin.js.asDynamic' call
    this.array_1.splice(insertionRangeCheck(this, index), 0, element);
    this.modCount_1 = this.modCount_1 + 1 | 0;
  };
  protoOf(ArrayList).indexOf_si1fv9_k$ = function (element) {
    return indexOf(this.array_1, element);
  };
  protoOf(ArrayList).toString = function () {
    return arrayToString(this.array_1);
  };
  protoOf(ArrayList).toArray_jjyjqa_k$ = function () {
    return [].slice.call(this.array_1);
  };
  protoOf(ArrayList).toArray = function () {
    return this.toArray_jjyjqa_k$();
  };
  protoOf(ArrayList).checkIsMutable_jn1ih0_k$ = function () {
    if (this.isReadOnly_1)
      throw UnsupportedOperationException_init_$Create$();
  };
  function HashMap_init_$Init$(internalMap, $this) {
    AbstractMutableMap.call($this);
    HashMap.call($this);
    $this.internalMap_1 = internalMap;
    return $this;
  }
  function HashMap_init_$Init$_0($this) {
    HashMap_init_$Init$(InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashMap_init_$Create$() {
    return HashMap_init_$Init$_0(objectCreate(protoOf(HashMap)));
  }
  function HashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
    HashMap_init_$Init$(InternalHashMap_init_$Create$_0(initialCapacity, loadFactor), $this);
    return $this;
  }
  function HashMap_init_$Init$_2(initialCapacity, $this) {
    HashMap_init_$Init$_1(initialCapacity, 1.0, $this);
    return $this;
  }
  protoOf(HashMap).containsKey_aw81wo_k$ = function (key) {
    return this.internalMap_1.contains_vbgn2f_k$(key);
  };
  protoOf(HashMap).get_entries_p20ztl_k$ = function () {
    var tmp0_elvis_lhs = this.entriesView_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = new HashMapEntrySet(this.internalMap_1);
      // Inline function 'kotlin.collections.HashMap.<get-entries>.<anonymous>' call
      this.entriesView_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(HashMap).get_wei43m_k$ = function (key) {
    return this.internalMap_1.get_wei43m_k$(key);
  };
  protoOf(HashMap).put_4fpzoq_k$ = function (key, value) {
    return this.internalMap_1.put_4fpzoq_k$(key, value);
  };
  protoOf(HashMap).get_size_woubt6_k$ = function () {
    return this.internalMap_1.get_size_woubt6_k$();
  };
  function HashMap() {
    this.entriesView_1 = null;
  }
  function HashMapEntrySet(backing) {
    HashMapEntrySetBase.call(this, backing);
  }
  protoOf(HashMapEntrySet).iterator_jk1svi_k$ = function () {
    return this.backing_1.entriesIterator_or017i_k$();
  };
  function HashMapEntrySetBase(backing) {
    AbstractMutableSet.call(this);
    this.backing_1 = backing;
  }
  protoOf(HashMapEntrySetBase).get_size_woubt6_k$ = function () {
    return this.backing_1.get_size_woubt6_k$();
  };
  protoOf(HashMapEntrySetBase).isEmpty_y1axqb_k$ = function () {
    return this.backing_1.get_size_woubt6_k$() === 0;
  };
  protoOf(HashMapEntrySetBase).contains_pftbw2_k$ = function (element) {
    return this.backing_1.containsEntry_jg6xfi_k$(element);
  };
  protoOf(HashMapEntrySetBase).contains_aljjnj_k$ = function (element) {
    if (!(!(element == null) ? isInterface(element, Entry) : false))
      return false;
    return this.contains_pftbw2_k$((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).add_k8z7xs_k$ = function (element) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).add_utx5q5_k$ = function (element) {
    return this.add_k8z7xs_k$((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).containsAll_bwkf3g_k$ = function (elements) {
    return this.backing_1.containsAllEntries_m9iqdx_k$(elements);
  };
  function HashSet_init_$Init$(map, $this) {
    AbstractMutableSet.call($this);
    HashSet.call($this);
    $this.internalMap_1 = map;
    return $this;
  }
  function HashSet_init_$Init$_0($this) {
    HashSet_init_$Init$(InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashSet_init_$Create$() {
    return HashSet_init_$Init$_0(objectCreate(protoOf(HashSet)));
  }
  function HashSet_init_$Init$_1(initialCapacity, loadFactor, $this) {
    HashSet_init_$Init$(InternalHashMap_init_$Create$_0(initialCapacity, loadFactor), $this);
    return $this;
  }
  function HashSet_init_$Init$_2(initialCapacity, $this) {
    HashSet_init_$Init$_1(initialCapacity, 1.0, $this);
    return $this;
  }
  function HashSet_init_$Create$_0(initialCapacity) {
    return HashSet_init_$Init$_2(initialCapacity, objectCreate(protoOf(HashSet)));
  }
  protoOf(HashSet).add_utx5q5_k$ = function (element) {
    return this.internalMap_1.put_4fpzoq_k$(element, true) == null;
  };
  protoOf(HashSet).contains_aljjnj_k$ = function (element) {
    return this.internalMap_1.contains_vbgn2f_k$(element);
  };
  protoOf(HashSet).isEmpty_y1axqb_k$ = function () {
    return this.internalMap_1.get_size_woubt6_k$() === 0;
  };
  protoOf(HashSet).iterator_jk1svi_k$ = function () {
    return this.internalMap_1.keysIterator_mjslfm_k$();
  };
  protoOf(HashSet).get_size_woubt6_k$ = function () {
    return this.internalMap_1.get_size_woubt6_k$();
  };
  function HashSet() {
  }
  function computeHashSize($this, capacity) {
    return takeHighestOneBit(imul(coerceAtLeast_1(capacity, 1), 3));
  }
  function computeShift($this, hashSize) {
    // Inline function 'kotlin.countLeadingZeroBits' call
    return clz32(hashSize) + 1 | 0;
  }
  function checkForComodification($this) {
    if (!($this.map_1.modCount_1 === $this.expectedModCount_1))
      throw ConcurrentModificationException_init_$Create$_0('The backing map has been modified after this entry was obtained.');
  }
  function InternalHashMap_init_$Init$($this) {
    InternalHashMap_init_$Init$_0(8, $this);
    return $this;
  }
  function InternalHashMap_init_$Create$() {
    return InternalHashMap_init_$Init$(objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap_init_$Init$_0(initialCapacity, $this) {
    InternalHashMap.call($this, arrayOfUninitializedElements(initialCapacity), null, new Int32Array(initialCapacity), new Int32Array(computeHashSize(Companion_instance_2, initialCapacity)), 2, 0);
    return $this;
  }
  function InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
    InternalHashMap_init_$Init$_0(initialCapacity, $this);
    // Inline function 'kotlin.require' call
    if (!(loadFactor > 0)) {
      // Inline function 'kotlin.collections.InternalHashMap.<init>.<anonymous>' call
      var message = 'Non-positive load factor: ' + loadFactor;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function InternalHashMap_init_$Create$_0(initialCapacity, loadFactor) {
    return InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, objectCreate(protoOf(InternalHashMap)));
  }
  function _get_capacity__a9k9f3($this) {
    return $this.keysArray_1.length;
  }
  function _get_hashSize__tftcho($this) {
    return $this.hashArray_1.length;
  }
  function registerModification($this) {
    $this.modCount_1 = $this.modCount_1 + 1 | 0;
  }
  function ensureExtraCapacity($this, n) {
    if (shouldCompact($this, n)) {
      compact($this, true);
    } else {
      ensureCapacity($this, $this.length_1 + n | 0);
    }
  }
  function shouldCompact($this, extraCapacity) {
    var spareCapacity = _get_capacity__a9k9f3($this) - $this.length_1 | 0;
    var gaps = $this.length_1 - $this.get_size_woubt6_k$() | 0;
    return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (_get_capacity__a9k9f3($this) / 4 | 0);
  }
  function ensureCapacity($this, minCapacity) {
    if (minCapacity < 0)
      throw RuntimeException_init_$Create$_0('too many elements');
    if (minCapacity > _get_capacity__a9k9f3($this)) {
      var newSize = Companion_instance_3.newCapacity_k5ozfy_k$(_get_capacity__a9k9f3($this), minCapacity);
      $this.keysArray_1 = copyOfUninitializedElements($this.keysArray_1, newSize);
      var tmp = $this;
      var tmp0_safe_receiver = $this.valuesArray_1;
      tmp.valuesArray_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
      $this.presenceArray_1 = copyOf($this.presenceArray_1, newSize);
      var newHashSize = computeHashSize(Companion_instance_2, newSize);
      if (newHashSize > _get_hashSize__tftcho($this)) {
        rehash($this, newHashSize);
      }
    }
  }
  function allocateValuesArray($this) {
    var curValuesArray = $this.valuesArray_1;
    if (!(curValuesArray == null))
      return curValuesArray;
    var newValuesArray = arrayOfUninitializedElements(_get_capacity__a9k9f3($this));
    $this.valuesArray_1 = newValuesArray;
    return newValuesArray;
  }
  function hash($this, key) {
    return key == null ? 0 : imul(hashCode(key), -1640531527) >>> $this.hashShift_1 | 0;
  }
  function compact($this, updateHashArray) {
    var i = 0;
    var j = 0;
    var valuesArray = $this.valuesArray_1;
    while (i < $this.length_1) {
      var hash = $this.presenceArray_1[i];
      if (hash >= 0) {
        $this.keysArray_1[j] = $this.keysArray_1[i];
        if (!(valuesArray == null)) {
          valuesArray[j] = valuesArray[i];
        }
        if (updateHashArray) {
          $this.presenceArray_1[j] = hash;
          $this.hashArray_1[hash] = j + 1 | 0;
        }
        j = j + 1 | 0;
      }
      i = i + 1 | 0;
    }
    resetRange($this.keysArray_1, j, $this.length_1);
    if (valuesArray == null)
      null;
    else {
      resetRange(valuesArray, j, $this.length_1);
    }
    $this.length_1 = j;
  }
  function rehash($this, newHashSize) {
    registerModification($this);
    if ($this.length_1 > $this._size_1) {
      compact($this, false);
    }
    $this.hashArray_1 = new Int32Array(newHashSize);
    $this.hashShift_1 = computeShift(Companion_instance_2, newHashSize);
    var i = 0;
    while (i < $this.length_1) {
      var _unary__edvuaz = i;
      i = _unary__edvuaz + 1 | 0;
      if (!putRehash($this, _unary__edvuaz)) {
        throw IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
      }
    }
  }
  function putRehash($this, i) {
    var hash_0 = hash($this, $this.keysArray_1[i]);
    var probesLeft = $this.maxProbeDistance_1;
    while (true) {
      var index = $this.hashArray_1[hash_0];
      if (index === 0) {
        $this.hashArray_1[hash_0] = i + 1 | 0;
        $this.presenceArray_1[i] = hash_0;
        return true;
      }
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return false;
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function findKey($this, key) {
    var hash_0 = hash($this, key);
    var probesLeft = $this.maxProbeDistance_1;
    while (true) {
      var index = $this.hashArray_1[hash_0];
      if (index === 0)
        return -1;
      if (index > 0 && equals($this.keysArray_1[index - 1 | 0], key))
        return index - 1 | 0;
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return -1;
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function addKey($this, key) {
    $this.checkIsMutable_h5js84_k$();
    retry: while (true) {
      var hash_0 = hash($this, key);
      var tentativeMaxProbeDistance = coerceAtMost_0(imul($this.maxProbeDistance_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
      var probeDistance = 0;
      while (true) {
        var index = $this.hashArray_1[hash_0];
        if (index <= 0) {
          if ($this.length_1 >= _get_capacity__a9k9f3($this)) {
            ensureExtraCapacity($this, 1);
            continue retry;
          }
          var _unary__edvuaz = $this.length_1;
          $this.length_1 = _unary__edvuaz + 1 | 0;
          var putIndex = _unary__edvuaz;
          $this.keysArray_1[putIndex] = key;
          $this.presenceArray_1[putIndex] = hash_0;
          $this.hashArray_1[hash_0] = putIndex + 1 | 0;
          $this._size_1 = $this._size_1 + 1 | 0;
          registerModification($this);
          if (probeDistance > $this.maxProbeDistance_1)
            $this.maxProbeDistance_1 = probeDistance;
          return putIndex;
        }
        if (equals($this.keysArray_1[index - 1 | 0], key)) {
          return -index | 0;
        }
        probeDistance = probeDistance + 1 | 0;
        if (probeDistance > tentativeMaxProbeDistance) {
          rehash($this, imul(_get_hashSize__tftcho($this), 2));
          continue retry;
        }
        var _unary__edvuaz_0 = hash_0;
        hash_0 = _unary__edvuaz_0 - 1 | 0;
        if (_unary__edvuaz_0 === 0)
          hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
      }
    }
  }
  function contentEquals($this, other) {
    return $this._size_1 === other.get_size_woubt6_k$() && $this.containsAllEntries_m9iqdx_k$(other.get_entries_p20ztl_k$());
  }
  function Companion_2() {
    this.MAGIC_1 = -1640531527;
    this.INITIAL_CAPACITY_1 = 8;
    this.INITIAL_MAX_PROBE_DISTANCE_1 = 2;
    this.TOMBSTONE_1 = -1;
  }
  var Companion_instance_2;
  function Companion_getInstance_2() {
    return Companion_instance_2;
  }
  function Itr(map) {
    this.map_1 = map;
    this.index_1 = 0;
    this.lastIndex_1 = -1;
    this.expectedModCount_1 = this.map_1.modCount_1;
    this.initNext_evzkid_k$();
  }
  protoOf(Itr).initNext_evzkid_k$ = function () {
    while (this.index_1 < this.map_1.length_1 && this.map_1.presenceArray_1[this.index_1] < 0) {
      this.index_1 = this.index_1 + 1 | 0;
    }
  };
  protoOf(Itr).hasNext_bitz1p_k$ = function () {
    return this.index_1 < this.map_1.length_1;
  };
  protoOf(Itr).checkForComodification_o4dljl_k$ = function () {
    if (!(this.map_1.modCount_1 === this.expectedModCount_1))
      throw ConcurrentModificationException_init_$Create$();
  };
  function KeysItr(map) {
    Itr.call(this, map);
  }
  protoOf(KeysItr).next_20eer_k$ = function () {
    this.checkForComodification_o4dljl_k$();
    if (this.index_1 >= this.map_1.length_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.index_1;
    this.index_1 = _unary__edvuaz + 1 | 0;
    tmp.lastIndex_1 = _unary__edvuaz;
    var result = this.map_1.keysArray_1[this.lastIndex_1];
    this.initNext_evzkid_k$();
    return result;
  };
  function EntriesItr(map) {
    Itr.call(this, map);
  }
  protoOf(EntriesItr).next_20eer_k$ = function () {
    this.checkForComodification_o4dljl_k$();
    if (this.index_1 >= this.map_1.length_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.index_1;
    this.index_1 = _unary__edvuaz + 1 | 0;
    tmp.lastIndex_1 = _unary__edvuaz;
    var result = new EntryRef(this.map_1, this.lastIndex_1);
    this.initNext_evzkid_k$();
    return result;
  };
  protoOf(EntriesItr).nextHashCode_b13whm_k$ = function () {
    if (this.index_1 >= this.map_1.length_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.index_1;
    this.index_1 = _unary__edvuaz + 1 | 0;
    tmp.lastIndex_1 = _unary__edvuaz;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.map_1.keysArray_1[this.lastIndex_1];
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
    var tmp_0 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = ensureNotNull(this.map_1.valuesArray_1)[this.lastIndex_1];
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode(tmp0_safe_receiver_0);
    var result = tmp_0 ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
    this.initNext_evzkid_k$();
    return result;
  };
  protoOf(EntriesItr).nextAppendString_konuli_k$ = function (sb) {
    if (this.index_1 >= this.map_1.length_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.index_1;
    this.index_1 = _unary__edvuaz + 1 | 0;
    tmp.lastIndex_1 = _unary__edvuaz;
    var key = this.map_1.keysArray_1[this.lastIndex_1];
    if (equals(key, this.map_1))
      sb.append_22ad7x_k$('(this Map)');
    else
      sb.append_t8pm91_k$(key);
    sb.append_t84oo1_k$(_Char___init__impl__6a9atx(61));
    var value = ensureNotNull(this.map_1.valuesArray_1)[this.lastIndex_1];
    if (equals(value, this.map_1))
      sb.append_22ad7x_k$('(this Map)');
    else
      sb.append_t8pm91_k$(value);
    this.initNext_evzkid_k$();
  };
  function EntryRef(map, index) {
    this.map_1 = map;
    this.index_1 = index;
    this.expectedModCount_1 = this.map_1.modCount_1;
  }
  protoOf(EntryRef).get_key_18j28a_k$ = function () {
    checkForComodification(this);
    return this.map_1.keysArray_1[this.index_1];
  };
  protoOf(EntryRef).get_value_j01efc_k$ = function () {
    checkForComodification(this);
    return ensureNotNull(this.map_1.valuesArray_1)[this.index_1];
  };
  protoOf(EntryRef).equals = function (other) {
    var tmp;
    var tmp_0;
    if (!(other == null) ? isInterface(other, Entry) : false) {
      tmp_0 = equals(other.get_key_18j28a_k$(), this.get_key_18j28a_k$());
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = equals(other.get_value_j01efc_k$(), this.get_value_j01efc_k$());
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EntryRef).hashCode = function () {
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.get_key_18j28a_k$();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
    var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = this.get_value_j01efc_k$();
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode(tmp0_safe_receiver_0);
    return tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  };
  protoOf(EntryRef).toString = function () {
    return toString_0(this.get_key_18j28a_k$()) + '=' + toString_0(this.get_value_j01efc_k$());
  };
  function InternalHashMap(keysArray, valuesArray, presenceArray, hashArray, maxProbeDistance, length) {
    this.keysArray_1 = keysArray;
    this.valuesArray_1 = valuesArray;
    this.presenceArray_1 = presenceArray;
    this.hashArray_1 = hashArray;
    this.maxProbeDistance_1 = maxProbeDistance;
    this.length_1 = length;
    this.hashShift_1 = computeShift(Companion_instance_2, _get_hashSize__tftcho(this));
    this.modCount_1 = 0;
    this._size_1 = 0;
    this.isReadOnly_1 = false;
  }
  protoOf(InternalHashMap).get_size_woubt6_k$ = function () {
    return this._size_1;
  };
  protoOf(InternalHashMap).get_wei43m_k$ = function (key) {
    var index = findKey(this, key);
    if (index < 0)
      return null;
    return ensureNotNull(this.valuesArray_1)[index];
  };
  protoOf(InternalHashMap).contains_vbgn2f_k$ = function (key) {
    return findKey(this, key) >= 0;
  };
  protoOf(InternalHashMap).put_4fpzoq_k$ = function (key, value) {
    var index = addKey(this, key);
    var valuesArray = allocateValuesArray(this);
    if (index < 0) {
      var oldValue = valuesArray[(-index | 0) - 1 | 0];
      valuesArray[(-index | 0) - 1 | 0] = value;
      return oldValue;
    } else {
      valuesArray[index] = value;
      return null;
    }
  };
  protoOf(InternalHashMap).equals = function (other) {
    var tmp;
    if (other === this) {
      tmp = true;
    } else {
      var tmp_0;
      if (!(other == null) ? isInterface(other, KtMap) : false) {
        tmp_0 = contentEquals(this, other);
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(InternalHashMap).hashCode = function () {
    var result = 0;
    var it = this.entriesIterator_or017i_k$();
    while (it.hasNext_bitz1p_k$()) {
      result = result + it.nextHashCode_b13whm_k$() | 0;
    }
    return result;
  };
  protoOf(InternalHashMap).toString = function () {
    var sb = StringBuilder_init_$Create$(2 + imul(this._size_1, 3) | 0);
    sb.append_22ad7x_k$('{');
    var i = 0;
    var it = this.entriesIterator_or017i_k$();
    while (it.hasNext_bitz1p_k$()) {
      if (i > 0) {
        sb.append_22ad7x_k$(', ');
      }
      it.nextAppendString_konuli_k$(sb);
      i = i + 1 | 0;
    }
    sb.append_22ad7x_k$('}');
    return sb.toString();
  };
  protoOf(InternalHashMap).checkIsMutable_h5js84_k$ = function () {
    if (this.isReadOnly_1)
      throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(InternalHashMap).containsEntry_jg6xfi_k$ = function (entry) {
    var index = findKey(this, entry.get_key_18j28a_k$());
    if (index < 0)
      return false;
    return equals(ensureNotNull(this.valuesArray_1)[index], entry.get_value_j01efc_k$());
  };
  protoOf(InternalHashMap).containsOtherEntry_yvdc55_k$ = function (entry) {
    return this.containsEntry_jg6xfi_k$(isInterface(entry, Entry) ? entry : THROW_CCE());
  };
  protoOf(InternalHashMap).keysIterator_mjslfm_k$ = function () {
    return new KeysItr(this);
  };
  protoOf(InternalHashMap).entriesIterator_or017i_k$ = function () {
    return new EntriesItr(this);
  };
  function InternalMap() {
  }
  function LinkedHashMap_init_$Init$($this) {
    HashMap_init_$Init$_0($this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap_init_$Create$() {
    return LinkedHashMap_init_$Init$(objectCreate(protoOf(LinkedHashMap)));
  }
  function LinkedHashMap_init_$Init$_0(initialCapacity, $this) {
    HashMap_init_$Init$_2(initialCapacity, $this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap_init_$Create$_0(initialCapacity) {
    return LinkedHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(LinkedHashMap)));
  }
  function LinkedHashMap() {
  }
  function LinkedHashSet_init_$Init$($this) {
    HashSet_init_$Init$_0($this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet_init_$Create$() {
    return LinkedHashSet_init_$Init$(objectCreate(protoOf(LinkedHashSet)));
  }
  function LinkedHashSet_init_$Init$_0(initialCapacity, loadFactor, $this) {
    HashSet_init_$Init$_1(initialCapacity, loadFactor, $this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet_init_$Init$_1(initialCapacity, $this) {
    LinkedHashSet_init_$Init$_0(initialCapacity, 1.0, $this);
    return $this;
  }
  function LinkedHashSet_init_$Create$_0(initialCapacity) {
    return LinkedHashSet_init_$Init$_1(initialCapacity, objectCreate(protoOf(LinkedHashSet)));
  }
  function LinkedHashSet() {
  }
  function RandomAccess() {
  }
  function Exception_init_$Init$($this) {
    extendThrowable($this);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$() {
    var tmp = Exception_init_$Init$(objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$);
    return tmp;
  }
  function Exception_init_$Init$_0(message, $this) {
    extendThrowable($this, message);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$_0(message) {
    var tmp = Exception_init_$Init$_0(message, objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$_0);
    return tmp;
  }
  function Exception() {
    captureStack(this, Exception);
  }
  function IllegalArgumentException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$() {
    var tmp = IllegalArgumentException_init_$Init$(objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$);
    return tmp;
  }
  function IllegalArgumentException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$_0(message) {
    var tmp = IllegalArgumentException_init_$Init$_0(message, objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$_0);
    return tmp;
  }
  function IllegalArgumentException() {
    captureStack(this, IllegalArgumentException);
  }
  function IllegalStateException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException_init_$Create$() {
    var tmp = IllegalStateException_init_$Init$(objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException_init_$Create$);
    return tmp;
  }
  function IllegalStateException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException_init_$Create$_0(message) {
    var tmp = IllegalStateException_init_$Init$_0(message, objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException_init_$Create$_0);
    return tmp;
  }
  function IllegalStateException() {
    captureStack(this, IllegalStateException);
  }
  function UnsupportedOperationException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    UnsupportedOperationException.call($this);
    return $this;
  }
  function UnsupportedOperationException_init_$Create$() {
    var tmp = UnsupportedOperationException_init_$Init$(objectCreate(protoOf(UnsupportedOperationException)));
    captureStack(tmp, UnsupportedOperationException_init_$Create$);
    return tmp;
  }
  function UnsupportedOperationException() {
    captureStack(this, UnsupportedOperationException);
  }
  function RuntimeException_init_$Init$($this) {
    Exception_init_$Init$($this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$() {
    var tmp = RuntimeException_init_$Init$(objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$);
    return tmp;
  }
  function RuntimeException_init_$Init$_0(message, $this) {
    Exception_init_$Init$_0(message, $this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$_0(message) {
    var tmp = RuntimeException_init_$Init$_0(message, objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$_0);
    return tmp;
  }
  function RuntimeException() {
    captureStack(this, RuntimeException);
  }
  function NoSuchElementException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException_init_$Create$() {
    var tmp = NoSuchElementException_init_$Init$(objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException_init_$Create$);
    return tmp;
  }
  function NoSuchElementException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException_init_$Create$_0(message) {
    var tmp = NoSuchElementException_init_$Init$_0(message, objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException_init_$Create$_0);
    return tmp;
  }
  function NoSuchElementException() {
    captureStack(this, NoSuchElementException);
  }
  function IndexOutOfBoundsException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$() {
    var tmp = IndexOutOfBoundsException_init_$Init$(objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$);
    return tmp;
  }
  function IndexOutOfBoundsException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$_0(message) {
    var tmp = IndexOutOfBoundsException_init_$Init$_0(message, objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$_0);
    return tmp;
  }
  function IndexOutOfBoundsException() {
    captureStack(this, IndexOutOfBoundsException);
  }
  function ConcurrentModificationException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException_init_$Create$() {
    var tmp = ConcurrentModificationException_init_$Init$(objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException_init_$Create$);
    return tmp;
  }
  function ConcurrentModificationException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException_init_$Create$_0(message) {
    var tmp = ConcurrentModificationException_init_$Init$_0(message, objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException_init_$Create$_0);
    return tmp;
  }
  function ConcurrentModificationException() {
    captureStack(this, ConcurrentModificationException);
  }
  function ArithmeticException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ArithmeticException.call($this);
    return $this;
  }
  function ArithmeticException_init_$Create$() {
    var tmp = ArithmeticException_init_$Init$(objectCreate(protoOf(ArithmeticException)));
    captureStack(tmp, ArithmeticException_init_$Create$);
    return tmp;
  }
  function ArithmeticException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    ArithmeticException.call($this);
    return $this;
  }
  function ArithmeticException_init_$Create$_0(message) {
    var tmp = ArithmeticException_init_$Init$_0(message, objectCreate(protoOf(ArithmeticException)));
    captureStack(tmp, ArithmeticException_init_$Create$_0);
    return tmp;
  }
  function ArithmeticException() {
    captureStack(this, ArithmeticException);
  }
  function NullPointerException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NullPointerException.call($this);
    return $this;
  }
  function NullPointerException_init_$Create$() {
    var tmp = NullPointerException_init_$Init$(objectCreate(protoOf(NullPointerException)));
    captureStack(tmp, NullPointerException_init_$Create$);
    return tmp;
  }
  function NullPointerException() {
    captureStack(this, NullPointerException);
  }
  function NoWhenBranchMatchedException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NoWhenBranchMatchedException.call($this);
    return $this;
  }
  function NoWhenBranchMatchedException_init_$Create$() {
    var tmp = NoWhenBranchMatchedException_init_$Init$(objectCreate(protoOf(NoWhenBranchMatchedException)));
    captureStack(tmp, NoWhenBranchMatchedException_init_$Create$);
    return tmp;
  }
  function NoWhenBranchMatchedException() {
    captureStack(this, NoWhenBranchMatchedException);
  }
  function ClassCastException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ClassCastException.call($this);
    return $this;
  }
  function ClassCastException_init_$Create$() {
    var tmp = ClassCastException_init_$Init$(objectCreate(protoOf(ClassCastException)));
    captureStack(tmp, ClassCastException_init_$Create$);
    return tmp;
  }
  function ClassCastException() {
    captureStack(this, ClassCastException);
  }
  function lazy(initializer) {
    return new UnsafeLazyImpl(initializer);
  }
  function fillFrom(src, dst) {
    var srcLen = src.length;
    var dstLen = dst.length;
    var index = 0;
    // Inline function 'kotlin.js.unsafeCast' call
    var arr = dst;
    while (index < srcLen && index < dstLen) {
      var tmp = index;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      arr[tmp] = src[_unary__edvuaz];
    }
    return dst;
  }
  function arrayCopyResize(source, newSize, defaultValue) {
    // Inline function 'kotlin.js.unsafeCast' call
    var result = source.slice(0, newSize);
    // Inline function 'kotlin.copyArrayType' call
    if (source.$type$ !== undefined) {
      result.$type$ = source.$type$;
    }
    var index = source.length;
    if (newSize > index) {
      // Inline function 'kotlin.js.asDynamic' call
      result.length = newSize;
      while (index < newSize) {
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        result[_unary__edvuaz] = defaultValue;
      }
    }
    return result;
  }
  function KProperty1() {
  }
  function KProperty0() {
  }
  function StringBuilder_init_$Init$(capacity, $this) {
    StringBuilder_init_$Init$_0($this);
    return $this;
  }
  function StringBuilder_init_$Create$(capacity) {
    return StringBuilder_init_$Init$(capacity, objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder_init_$Init$_0($this) {
    StringBuilder.call($this, '');
    return $this;
  }
  function StringBuilder_init_$Create$_0() {
    return StringBuilder_init_$Init$_0(objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder(content) {
    this.string_1 = content;
  }
  protoOf(StringBuilder).append_t84oo1_k$ = function (value) {
    this.string_1 = this.string_1 + toString(value);
    return this;
  };
  protoOf(StringBuilder).append_jgojdo_k$ = function (value) {
    this.string_1 = this.string_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).append_t8pm91_k$ = function (value) {
    this.string_1 = this.string_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).append_22ad7x_k$ = function (value) {
    var tmp = this;
    var tmp_0 = this.string_1;
    tmp.string_1 = tmp_0 + (value == null ? 'null' : value);
    return this;
  };
  protoOf(StringBuilder).toString = function () {
    return this.string_1;
  };
  function AbstractCollection$toString$lambda(this$0) {
    return function (it) {
      return it === this$0 ? '(this Collection)' : toString_0(it);
    };
  }
  function AbstractCollection() {
  }
  protoOf(AbstractCollection).contains_aljjnj_k$ = function (element) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(this, Collection)) {
        tmp = this.isEmpty_y1axqb_k$();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = this.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element_0 = _iterator__ex2g4s.next_20eer_k$();
        // Inline function 'kotlin.collections.AbstractCollection.contains.<anonymous>' call
        if (equals(element_0, element)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).containsAll_bwkf3g_k$ = function (elements) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(elements, Collection)) {
        tmp = elements.isEmpty_y1axqb_k$();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = elements.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        // Inline function 'kotlin.collections.AbstractCollection.containsAll.<anonymous>' call
        if (!this.contains_aljjnj_k$(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).isEmpty_y1axqb_k$ = function () {
    return this.get_size_woubt6_k$() === 0;
  };
  protoOf(AbstractCollection).toString = function () {
    return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$toString$lambda(this));
  };
  protoOf(AbstractCollection).toArray = function () {
    return collectionToArray(this);
  };
  function IteratorImpl_0($outer) {
    this.$this_1 = $outer;
    this.index_1 = 0;
  }
  protoOf(IteratorImpl_0).hasNext_bitz1p_k$ = function () {
    return this.index_1 < this.$this_1.get_size_woubt6_k$();
  };
  protoOf(IteratorImpl_0).next_20eer_k$ = function () {
    if (!this.hasNext_bitz1p_k$())
      throw NoSuchElementException_init_$Create$();
    var _unary__edvuaz = this.index_1;
    this.index_1 = _unary__edvuaz + 1 | 0;
    return this.$this_1.get_c1px32_k$(_unary__edvuaz);
  };
  function ListIteratorImpl_0($outer, index) {
    this.$this_2 = $outer;
    IteratorImpl_0.call(this, $outer);
    Companion_instance_3.checkPositionIndex_w4k0on_k$(index, this.$this_2.get_size_woubt6_k$());
    this.index_1 = index;
  }
  function Companion_3() {
    this.maxArraySize_1 = 2147483639;
  }
  protoOf(Companion_3).checkElementIndex_s0yg86_k$ = function (index, size) {
    if (index < 0 || index >= size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_3).checkPositionIndex_w4k0on_k$ = function (index, size) {
    if (index < 0 || index > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_3).checkRangeIndexes_mmy49x_k$ = function (fromIndex, toIndex, size) {
    if (fromIndex < 0 || toIndex > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex + ', size: ' + size);
    }
    if (fromIndex > toIndex) {
      throw IllegalArgumentException_init_$Create$_0('fromIndex: ' + fromIndex + ' > toIndex: ' + toIndex);
    }
  };
  protoOf(Companion_3).newCapacity_k5ozfy_k$ = function (oldCapacity, minCapacity) {
    var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
    if ((newCapacity - minCapacity | 0) < 0)
      newCapacity = minCapacity;
    if ((newCapacity - 2147483639 | 0) > 0)
      newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
    return newCapacity;
  };
  protoOf(Companion_3).orderedHashCode_srkix_k$ = function (c) {
    var hashCode_0 = 1;
    var _iterator__ex2g4s = c.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var e = _iterator__ex2g4s.next_20eer_k$();
      var tmp = imul(31, hashCode_0);
      var tmp1_elvis_lhs = e == null ? null : hashCode(e);
      hashCode_0 = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode_0;
  };
  protoOf(Companion_3).orderedEquals_jt170c_k$ = function (c, other) {
    if (!(c.get_size_woubt6_k$() === other.get_size_woubt6_k$()))
      return false;
    var otherIterator = other.iterator_jk1svi_k$();
    var _iterator__ex2g4s = c.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var elem = _iterator__ex2g4s.next_20eer_k$();
      var elemOther = otherIterator.next_20eer_k$();
      if (!equals(elem, elemOther)) {
        return false;
      }
    }
    return true;
  };
  var Companion_instance_3;
  function Companion_getInstance_3() {
    return Companion_instance_3;
  }
  function AbstractList() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractList).iterator_jk1svi_k$ = function () {
    return new IteratorImpl_0(this);
  };
  protoOf(AbstractList).listIterator_70e65o_k$ = function (index) {
    return new ListIteratorImpl_0(this, index);
  };
  protoOf(AbstractList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtList) : false))
      return false;
    return Companion_instance_3.orderedEquals_jt170c_k$(this, other);
  };
  protoOf(AbstractList).hashCode = function () {
    return Companion_instance_3.orderedHashCode_srkix_k$(this);
  };
  function toString_2($this, entry) {
    return toString_3($this, entry.get_key_18j28a_k$()) + '=' + toString_3($this, entry.get_value_j01efc_k$());
  }
  function toString_3($this, o) {
    return o === $this ? '(this Map)' : toString_0(o);
  }
  function implFindEntry($this, key) {
    var tmp0 = $this.get_entries_p20ztl_k$();
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        // Inline function 'kotlin.collections.AbstractMap.implFindEntry.<anonymous>' call
        if (equals(element.get_key_18j28a_k$(), key)) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    return tmp$ret$1;
  }
  function Companion_4() {
  }
  var Companion_instance_4;
  function Companion_getInstance_4() {
    return Companion_instance_4;
  }
  function AbstractMap$toString$lambda(this$0) {
    return function (it) {
      return toString_2(this$0, it);
    };
  }
  function AbstractMap() {
    this._keys_1 = null;
    this._values_1 = null;
  }
  protoOf(AbstractMap).containsKey_aw81wo_k$ = function (key) {
    return !(implFindEntry(this, key) == null);
  };
  protoOf(AbstractMap).containsEntry_50dpfo_k$ = function (entry) {
    if (!(!(entry == null) ? isInterface(entry, Entry) : false))
      return false;
    var key = entry.get_key_18j28a_k$();
    var value = entry.get_value_j01efc_k$();
    // Inline function 'kotlin.collections.get' call
    var ourValue = (isInterface(this, KtMap) ? this : THROW_CCE()).get_wei43m_k$(key);
    if (!equals(value, ourValue)) {
      return false;
    }
    var tmp;
    if (ourValue == null) {
      // Inline function 'kotlin.collections.containsKey' call
      tmp = !(isInterface(this, KtMap) ? this : THROW_CCE()).containsKey_aw81wo_k$(key);
    } else {
      tmp = false;
    }
    if (tmp) {
      return false;
    }
    return true;
  };
  protoOf(AbstractMap).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtMap) : false))
      return false;
    if (!(this.get_size_woubt6_k$() === other.get_size_woubt6_k$()))
      return false;
    var tmp0 = other.get_entries_p20ztl_k$();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.isEmpty_y1axqb_k$();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        // Inline function 'kotlin.collections.AbstractMap.equals.<anonymous>' call
        if (!this.containsEntry_50dpfo_k$(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMap).get_wei43m_k$ = function (key) {
    var tmp0_safe_receiver = implFindEntry(this, key);
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.get_value_j01efc_k$();
  };
  protoOf(AbstractMap).hashCode = function () {
    return hashCode(this.get_entries_p20ztl_k$());
  };
  protoOf(AbstractMap).get_size_woubt6_k$ = function () {
    return this.get_entries_p20ztl_k$().get_size_woubt6_k$();
  };
  protoOf(AbstractMap).toString = function () {
    var tmp = this.get_entries_p20ztl_k$();
    return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$toString$lambda(this));
  };
  function Companion_5() {
  }
  protoOf(Companion_5).unorderedHashCode_8c2ypq_k$ = function (c) {
    var hashCode_0 = 0;
    var _iterator__ex2g4s = c.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      var tmp = hashCode_0;
      var tmp1_elvis_lhs = element == null ? null : hashCode(element);
      hashCode_0 = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode_0;
  };
  protoOf(Companion_5).setEquals_mjzluv_k$ = function (c, other) {
    if (!(c.get_size_woubt6_k$() === other.get_size_woubt6_k$()))
      return false;
    return c.containsAll_bwkf3g_k$(other);
  };
  var Companion_instance_5;
  function Companion_getInstance_5() {
    return Companion_instance_5;
  }
  function collectionToArrayCommonImpl(collection) {
    if (collection.isEmpty_y1axqb_k$()) {
      // Inline function 'kotlin.emptyArray' call
      return [];
    }
    // Inline function 'kotlin.arrayOfNulls' call
    var size = collection.get_size_woubt6_k$();
    var destination = fillArrayVal(Array(size), null);
    var iterator = collection.iterator_jk1svi_k$();
    var index = 0;
    while (iterator.hasNext_bitz1p_k$()) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      destination[_unary__edvuaz] = iterator.next_20eer_k$();
    }
    return destination;
  }
  function listOf_0(elements) {
    return elements.length > 0 ? asList(elements) : emptyList();
  }
  function emptyList() {
    return EmptyList_getInstance();
  }
  function get_lastIndex(_this__u8e3s4) {
    return _this__u8e3s4.get_size_woubt6_k$() - 1 | 0;
  }
  function optimizeReadOnlyList(_this__u8e3s4) {
    switch (_this__u8e3s4.get_size_woubt6_k$()) {
      case 0:
        return emptyList();
      case 1:
        return listOf(_this__u8e3s4.get_c1px32_k$(0));
      default:
        return _this__u8e3s4;
    }
  }
  function EmptyList() {
    EmptyList_instance = this;
    this.serialVersionUID_1 = new Long(-1478467534, -1720727600);
  }
  protoOf(EmptyList).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtList) : false) {
      tmp = other.isEmpty_y1axqb_k$();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptyList).hashCode = function () {
    return 1;
  };
  protoOf(EmptyList).toString = function () {
    return '[]';
  };
  protoOf(EmptyList).get_size_woubt6_k$ = function () {
    return 0;
  };
  protoOf(EmptyList).isEmpty_y1axqb_k$ = function () {
    return true;
  };
  protoOf(EmptyList).contains_a7ux40_k$ = function (element) {
    return false;
  };
  protoOf(EmptyList).contains_aljjnj_k$ = function (element) {
    if (!false)
      return false;
    var tmp;
    if (false) {
      tmp = element;
    } else {
      tmp = THROW_CCE();
    }
    return this.contains_a7ux40_k$(tmp);
  };
  protoOf(EmptyList).get_c1px32_k$ = function (index) {
    throw IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + '.');
  };
  protoOf(EmptyList).iterator_jk1svi_k$ = function () {
    return EmptyIterator_instance;
  };
  protoOf(EmptyList).listIterator_70e65o_k$ = function (index) {
    if (!(index === 0))
      throw IndexOutOfBoundsException_init_$Create$_0('Index: ' + index);
    return EmptyIterator_instance;
  };
  var EmptyList_instance;
  function EmptyList_getInstance() {
    if (EmptyList_instance == null)
      new EmptyList();
    return EmptyList_instance;
  }
  function EmptyIterator() {
  }
  protoOf(EmptyIterator).hasNext_bitz1p_k$ = function () {
    return false;
  };
  protoOf(EmptyIterator).next_20eer_k$ = function () {
    throw NoSuchElementException_init_$Create$();
  };
  var EmptyIterator_instance;
  function EmptyIterator_getInstance() {
    return EmptyIterator_instance;
  }
  function asCollection(_this__u8e3s4) {
    return new ArrayAsCollection(_this__u8e3s4, false);
  }
  function throwIndexOverflow() {
    throw ArithmeticException_init_$Create$_0('Index overflow has happened.');
  }
  function arrayListOf(elements) {
    return elements.length === 0 ? ArrayList_init_$Create$() : ArrayList_init_$Create$_1(new ArrayAsCollection(elements, true));
  }
  function ArrayAsCollection(values, isVarargs) {
    this.values_1 = values;
    this.isVarargs_1 = isVarargs;
  }
  protoOf(ArrayAsCollection).get_size_woubt6_k$ = function () {
    return this.values_1.length;
  };
  protoOf(ArrayAsCollection).isEmpty_y1axqb_k$ = function () {
    // Inline function 'kotlin.collections.isEmpty' call
    return this.values_1.length === 0;
  };
  protoOf(ArrayAsCollection).iterator_jk1svi_k$ = function () {
    return arrayIterator(this.values_1);
  };
  function collectionSizeOrDefault(_this__u8e3s4, default_0) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4.get_size_woubt6_k$();
    } else {
      tmp = default_0;
    }
    return tmp;
  }
  function IntIterator() {
  }
  protoOf(IntIterator).next_20eer_k$ = function () {
    return this.nextInt_ujorgc_k$();
  };
  function setOf_0(elements) {
    return toSet(elements);
  }
  function emptySet() {
    return EmptySet_getInstance();
  }
  function hashSetOf(elements) {
    return toCollection(elements, HashSet_init_$Create$_0(mapCapacity(elements.length)));
  }
  function EmptySet() {
    EmptySet_instance = this;
    this.serialVersionUID_1 = new Long(1993859828, 793161749);
  }
  protoOf(EmptySet).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtSet) : false) {
      tmp = other.isEmpty_y1axqb_k$();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptySet).hashCode = function () {
    return 0;
  };
  protoOf(EmptySet).toString = function () {
    return '[]';
  };
  protoOf(EmptySet).get_size_woubt6_k$ = function () {
    return 0;
  };
  protoOf(EmptySet).isEmpty_y1axqb_k$ = function () {
    return true;
  };
  protoOf(EmptySet).contains_a7ux40_k$ = function (element) {
    return false;
  };
  protoOf(EmptySet).contains_aljjnj_k$ = function (element) {
    if (!false)
      return false;
    var tmp;
    if (false) {
      tmp = element;
    } else {
      tmp = THROW_CCE();
    }
    return this.contains_a7ux40_k$(tmp);
  };
  protoOf(EmptySet).containsAll_4yme17_k$ = function (elements) {
    return elements.isEmpty_y1axqb_k$();
  };
  protoOf(EmptySet).containsAll_bwkf3g_k$ = function (elements) {
    return this.containsAll_4yme17_k$(elements);
  };
  protoOf(EmptySet).iterator_jk1svi_k$ = function () {
    return EmptyIterator_instance;
  };
  var EmptySet_instance;
  function EmptySet_getInstance() {
    if (EmptySet_instance == null)
      new EmptySet();
    return EmptySet_instance;
  }
  function enumEntries(entries) {
    return new EnumEntriesList(entries);
  }
  function EnumEntriesList(entries) {
    AbstractList.call(this);
    this.entries_1 = entries;
  }
  protoOf(EnumEntriesList).get_size_woubt6_k$ = function () {
    return this.entries_1.length;
  };
  protoOf(EnumEntriesList).get_c1px32_k$ = function (index) {
    Companion_instance_3.checkElementIndex_s0yg86_k$(index, this.entries_1.length);
    return this.entries_1[index];
  };
  protoOf(EnumEntriesList).contains_qvgeh3_k$ = function (element) {
    if (element === null)
      return false;
    var target = getOrNull(this.entries_1, element.ordinal_1);
    return target === element;
  };
  protoOf(EnumEntriesList).contains_aljjnj_k$ = function (element) {
    if (!(element instanceof Enum))
      return false;
    return this.contains_qvgeh3_k$(element instanceof Enum ? element : THROW_CCE());
  };
  function getProgressionLastElement(start, end, step) {
    var tmp;
    if (step > 0) {
      tmp = start >= end ? end : end - differenceModulo(end, start, step) | 0;
    } else if (step < 0) {
      tmp = start <= end ? end : end + differenceModulo(start, end, -step | 0) | 0;
    } else {
      throw IllegalArgumentException_init_$Create$_0('Step is zero.');
    }
    return tmp;
  }
  function differenceModulo(a, b, c) {
    return mod(mod(a, c) - mod(b, c) | 0, c);
  }
  function mod(a, b) {
    var mod = a % b | 0;
    return mod >= 0 ? mod : mod + b | 0;
  }
  function Companion_6() {
    Companion_instance_6 = this;
    this.EMPTY_1 = new IntRange(1, 0);
  }
  var Companion_instance_6;
  function Companion_getInstance_6() {
    if (Companion_instance_6 == null)
      new Companion_6();
    return Companion_instance_6;
  }
  function IntRange(start, endInclusive) {
    Companion_getInstance_6();
    IntProgression.call(this, start, endInclusive, 1);
  }
  protoOf(IntRange).isEmpty_y1axqb_k$ = function () {
    return this.first_1 > this.last_1;
  };
  protoOf(IntRange).equals = function (other) {
    var tmp;
    if (other instanceof IntRange) {
      tmp = this.isEmpty_y1axqb_k$() && other.isEmpty_y1axqb_k$() || (this.first_1 === other.first_1 && this.last_1 === other.last_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntRange).hashCode = function () {
    return this.isEmpty_y1axqb_k$() ? -1 : imul(31, this.first_1) + this.last_1 | 0;
  };
  protoOf(IntRange).toString = function () {
    return '' + this.first_1 + '..' + this.last_1;
  };
  function IntProgressionIterator(first, last, step) {
    IntIterator.call(this);
    this.step_1 = step;
    this.finalElement_1 = last;
    this.hasNext_1 = this.step_1 > 0 ? first <= last : first >= last;
    this.next_1 = this.hasNext_1 ? first : this.finalElement_1;
  }
  protoOf(IntProgressionIterator).hasNext_bitz1p_k$ = function () {
    return this.hasNext_1;
  };
  protoOf(IntProgressionIterator).nextInt_ujorgc_k$ = function () {
    var value = this.next_1;
    if (value === this.finalElement_1) {
      if (!this.hasNext_1)
        throw NoSuchElementException_init_$Create$();
      this.hasNext_1 = false;
    } else {
      this.next_1 = this.next_1 + this.step_1 | 0;
    }
    return value;
  };
  function Companion_7() {
  }
  var Companion_instance_7;
  function Companion_getInstance_7() {
    return Companion_instance_7;
  }
  function IntProgression(start, endInclusive, step) {
    if (step === 0)
      throw IllegalArgumentException_init_$Create$_0('Step must be non-zero.');
    if (step === -2147483648)
      throw IllegalArgumentException_init_$Create$_0('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
    this.first_1 = start;
    this.last_1 = getProgressionLastElement(start, endInclusive, step);
    this.step_1 = step;
  }
  protoOf(IntProgression).iterator_jk1svi_k$ = function () {
    return new IntProgressionIterator(this.first_1, this.last_1, this.step_1);
  };
  protoOf(IntProgression).isEmpty_y1axqb_k$ = function () {
    return this.step_1 > 0 ? this.first_1 > this.last_1 : this.first_1 < this.last_1;
  };
  protoOf(IntProgression).equals = function (other) {
    var tmp;
    if (other instanceof IntProgression) {
      tmp = this.isEmpty_y1axqb_k$() && other.isEmpty_y1axqb_k$() || (this.first_1 === other.first_1 && this.last_1 === other.last_1 && this.step_1 === other.step_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntProgression).hashCode = function () {
    return this.isEmpty_y1axqb_k$() ? -1 : imul(31, imul(31, this.first_1) + this.last_1 | 0) + this.step_1 | 0;
  };
  protoOf(IntProgression).toString = function () {
    return this.step_1 > 0 ? '' + this.first_1 + '..' + this.last_1 + ' step ' + this.step_1 : '' + this.first_1 + ' downTo ' + this.last_1 + ' step ' + (-this.step_1 | 0);
  };
  function appendElement(_this__u8e3s4, element, transform) {
    if (!(transform == null))
      _this__u8e3s4.append_jgojdo_k$(transform(element));
    else {
      if (element == null ? true : isCharSequence(element))
        _this__u8e3s4.append_jgojdo_k$(element);
      else {
        if (element instanceof Char)
          _this__u8e3s4.append_t84oo1_k$(element.value_1);
        else {
          _this__u8e3s4.append_jgojdo_k$(toString_1(element));
        }
      }
    }
  }
  function UnsafeLazyImpl(initializer) {
    this.initializer_1 = initializer;
    this._value_1 = UNINITIALIZED_VALUE_instance;
  }
  protoOf(UnsafeLazyImpl).get_value_j01efc_k$ = function () {
    if (this._value_1 === UNINITIALIZED_VALUE_instance) {
      this._value_1 = ensureNotNull(this.initializer_1)();
      this.initializer_1 = null;
    }
    var tmp = this._value_1;
    return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
  };
  protoOf(UnsafeLazyImpl).isInitialized_2wsk3a_k$ = function () {
    return !(this._value_1 === UNINITIALIZED_VALUE_instance);
  };
  protoOf(UnsafeLazyImpl).toString = function () {
    return this.isInitialized_2wsk3a_k$() ? toString_0(this.get_value_j01efc_k$()) : 'Lazy value not initialized yet.';
  };
  function UNINITIALIZED_VALUE() {
  }
  var UNINITIALIZED_VALUE_instance;
  function UNINITIALIZED_VALUE_getInstance() {
    return UNINITIALIZED_VALUE_instance;
  }
  function Pair(first, second) {
    this.first_1 = first;
    this.second_1 = second;
  }
  protoOf(Pair).toString = function () {
    return '(' + toString_0(this.first_1) + ', ' + toString_0(this.second_1) + ')';
  };
  protoOf(Pair).component1_7eebsc_k$ = function () {
    return this.first_1;
  };
  protoOf(Pair).component2_7eebsb_k$ = function () {
    return this.second_1;
  };
  protoOf(Pair).hashCode = function () {
    var result = this.first_1 == null ? 0 : hashCode(this.first_1);
    result = imul(result, 31) + (this.second_1 == null ? 0 : hashCode(this.second_1)) | 0;
    return result;
  };
  protoOf(Pair).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Pair))
      return false;
    var tmp0_other_with_cast = other instanceof Pair ? other : THROW_CCE();
    if (!equals(this.first_1, tmp0_other_with_cast.first_1))
      return false;
    if (!equals(this.second_1, tmp0_other_with_cast.second_1))
      return false;
    return true;
  };
  function to(_this__u8e3s4, that) {
    return new Pair(_this__u8e3s4, that);
  }
  function Triple(first, second, third) {
    this.first_1 = first;
    this.second_1 = second;
    this.third_1 = third;
  }
  protoOf(Triple).toString = function () {
    return '(' + toString_0(this.first_1) + ', ' + toString_0(this.second_1) + ', ' + toString_0(this.third_1) + ')';
  };
  protoOf(Triple).component1_7eebsc_k$ = function () {
    return this.first_1;
  };
  protoOf(Triple).component2_7eebsb_k$ = function () {
    return this.second_1;
  };
  protoOf(Triple).component3_7eebsa_k$ = function () {
    return this.third_1;
  };
  protoOf(Triple).hashCode = function () {
    var result = this.first_1 == null ? 0 : hashCode(this.first_1);
    result = imul(result, 31) + (this.second_1 == null ? 0 : hashCode(this.second_1)) | 0;
    result = imul(result, 31) + (this.third_1 == null ? 0 : hashCode(this.third_1)) | 0;
    return result;
  };
  protoOf(Triple).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Triple))
      return false;
    var tmp0_other_with_cast = other instanceof Triple ? other : THROW_CCE();
    if (!equals(this.first_1, tmp0_other_with_cast.first_1))
      return false;
    if (!equals(this.second_1, tmp0_other_with_cast.second_1))
      return false;
    if (!equals(this.third_1, tmp0_other_with_cast.third_1))
      return false;
    return true;
  };
  function compileShader($this, type, src) {
    var shader = GLES20_getInstance().glCreateShader_lnvnqm_k$(type);
    GLES20_getInstance().glShaderSource_gibzef_k$(shader, src);
    GLES20_getInstance().glCompileShader_b7e61h_k$(shader);
    var compiled = new Int32Array(1);
    GLES20_getInstance().glGetShaderiv_q8bs80_k$(shader, 35713, compiled, 0);
    if (compiled[0] === 0) {
      GLES20_getInstance().glDeleteShader_il38y5_k$(shader);
      return 0;
    }
    return shader;
  }
  function Companion_8() {
    this.VERTEX_SHADER_1 = '\n            attribute vec3 aPosition;\n            attribute vec3 aNormal;\n            uniform mat4 uMVPMatrix;\n            uniform mat3 uNormalMatrix;\n            varying vec3 vNormal;\n            void main() {\n                vNormal = normalize(uNormalMatrix * aNormal);\n                gl_Position = uMVPMatrix * vec4(aPosition, 1.0);\n            }\n        ';
    this.FRAGMENT_SHADER_1 = '\n            precision mediump float;\n            varying vec3 vNormal;\n            uniform vec3 uColor;\n            uniform vec3 uLightDir;\n            uniform vec3 uSkyAmbient;\n            uniform vec3 uGroundAmbient;\n            uniform float uEmissive;\n            uniform float uSpecular;\n            uniform float uShininess;\n            uniform float uRimStrength;\n            uniform float uAlpha;\n            void main() {\n                vec3 N = normalize(vNormal);\n                vec3 L = normalize(uLightDir);\n                vec3 V = vec3(0.0, 0.25, 0.968);\n                float ndotl = max(dot(N, L), 0.0);\n                float wrap = clamp(dot(N, L) * 0.55 + 0.45, 0.0, 1.0);\n                vec3 hemi = mix(uGroundAmbient, uSkyAmbient, clamp(N.y * 0.5 + 0.5, 0.0, 1.0));\n                vec3 H = normalize(L + V);\n                float spec = pow(max(dot(N, H), 0.0), uShininess) * uSpecular * step(0.01, ndotl);\n                float rim = pow(1.0 - max(dot(N, V), 0.0), 2.6) * uRimStrength;\n                vec3 lit = uColor * (hemi * 0.48 + wrap * 0.72) + vec3(1.0, 0.98, 0.92) * (spec + rim);\n                vec3 finalCol = mix(lit, uColor * 1.15, clamp(uEmissive, 0.0, 1.0));\n                gl_FragColor = vec4(clamp(finalCol, 0.0, 1.0), uAlpha);\n            }\n        ';
  }
  var Companion_instance_8;
  function Companion_getInstance_8() {
    return Companion_instance_8;
  }
  function Toy3DShader() {
    this.program_1 = 0;
    this.aPosition_1 = -1;
    this.aNormal_1 = -1;
    this.uMVPMatrix_1 = -1;
    this.uNormalMatrix_1 = -1;
    this.uColor_1 = -1;
    this.uLightDir_1 = -1;
    this.uSkyAmbient_1 = -1;
    this.uGroundAmbient_1 = -1;
    this.uEmissive_1 = -1;
    this.uSpecular_1 = -1;
    this.uShininess_1 = -1;
    this.uRimStrength_1 = -1;
    this.uAlpha_1 = -1;
    this.tmpModel_1 = Mat4_instance.create_md4cuc_k$();
    this.tmpMVP_1 = Mat4_instance.create_md4cuc_k$();
    this.tmpInv_1 = Mat4_instance.create_md4cuc_k$();
    this.tmpTrans_1 = Mat4_instance.create_md4cuc_k$();
    this.tmpNorm9__1 = new Float32Array(9);
    this.viewProjMatrix_1 = Mat4_instance.create_md4cuc_k$();
  }
  protoOf(Toy3DShader).init_1xdsg_k$ = function () {
    var vs = compileShader(this, 35633, '\n            attribute vec3 aPosition;\n            attribute vec3 aNormal;\n            uniform mat4 uMVPMatrix;\n            uniform mat3 uNormalMatrix;\n            varying vec3 vNormal;\n            void main() {\n                vNormal = normalize(uNormalMatrix * aNormal);\n                gl_Position = uMVPMatrix * vec4(aPosition, 1.0);\n            }\n        ');
    var fs = compileShader(this, 35632, '\n            precision mediump float;\n            varying vec3 vNormal;\n            uniform vec3 uColor;\n            uniform vec3 uLightDir;\n            uniform vec3 uSkyAmbient;\n            uniform vec3 uGroundAmbient;\n            uniform float uEmissive;\n            uniform float uSpecular;\n            uniform float uShininess;\n            uniform float uRimStrength;\n            uniform float uAlpha;\n            void main() {\n                vec3 N = normalize(vNormal);\n                vec3 L = normalize(uLightDir);\n                vec3 V = vec3(0.0, 0.25, 0.968);\n                float ndotl = max(dot(N, L), 0.0);\n                float wrap = clamp(dot(N, L) * 0.55 + 0.45, 0.0, 1.0);\n                vec3 hemi = mix(uGroundAmbient, uSkyAmbient, clamp(N.y * 0.5 + 0.5, 0.0, 1.0));\n                vec3 H = normalize(L + V);\n                float spec = pow(max(dot(N, H), 0.0), uShininess) * uSpecular * step(0.01, ndotl);\n                float rim = pow(1.0 - max(dot(N, V), 0.0), 2.6) * uRimStrength;\n                vec3 lit = uColor * (hemi * 0.48 + wrap * 0.72) + vec3(1.0, 0.98, 0.92) * (spec + rim);\n                vec3 finalCol = mix(lit, uColor * 1.15, clamp(uEmissive, 0.0, 1.0));\n                gl_FragColor = vec4(clamp(finalCol, 0.0, 1.0), uAlpha);\n            }\n        ');
    if (vs === 0 || fs === 0)
      return false;
    this.program_1 = GLES20_getInstance().glCreateProgram_5j2y9v_k$();
    GLES20_getInstance().glAttachShader_jh2mf5_k$(this.program_1, vs);
    GLES20_getInstance().glAttachShader_jh2mf5_k$(this.program_1, fs);
    GLES20_getInstance().glLinkProgram_k1gowt_k$(this.program_1);
    var linked = new Int32Array(1);
    GLES20_getInstance().glGetProgramiv_3jpy4d_k$(this.program_1, 35714, linked, 0);
    if (linked[0] === 0) {
      GLES20_getInstance().glDeleteProgram_iwh3f8_k$(this.program_1);
      this.program_1 = 0;
      return false;
    }
    GLES20_getInstance().glDeleteShader_il38y5_k$(vs);
    GLES20_getInstance().glDeleteShader_il38y5_k$(fs);
    this.aPosition_1 = GLES20_getInstance().glGetAttribLocation_byk95e_k$(this.program_1, 'aPosition');
    this.aNormal_1 = GLES20_getInstance().glGetAttribLocation_byk95e_k$(this.program_1, 'aNormal');
    this.uMVPMatrix_1 = GLES20_getInstance().glGetUniformLocation_rbhj9i_k$(this.program_1, 'uMVPMatrix');
    this.uNormalMatrix_1 = GLES20_getInstance().glGetUniformLocation_rbhj9i_k$(this.program_1, 'uNormalMatrix');
    this.uColor_1 = GLES20_getInstance().glGetUniformLocation_rbhj9i_k$(this.program_1, 'uColor');
    this.uLightDir_1 = GLES20_getInstance().glGetUniformLocation_rbhj9i_k$(this.program_1, 'uLightDir');
    this.uSkyAmbient_1 = GLES20_getInstance().glGetUniformLocation_rbhj9i_k$(this.program_1, 'uSkyAmbient');
    this.uGroundAmbient_1 = GLES20_getInstance().glGetUniformLocation_rbhj9i_k$(this.program_1, 'uGroundAmbient');
    this.uEmissive_1 = GLES20_getInstance().glGetUniformLocation_rbhj9i_k$(this.program_1, 'uEmissive');
    this.uSpecular_1 = GLES20_getInstance().glGetUniformLocation_rbhj9i_k$(this.program_1, 'uSpecular');
    this.uShininess_1 = GLES20_getInstance().glGetUniformLocation_rbhj9i_k$(this.program_1, 'uShininess');
    this.uRimStrength_1 = GLES20_getInstance().glGetUniformLocation_rbhj9i_k$(this.program_1, 'uRimStrength');
    this.uAlpha_1 = GLES20_getInstance().glGetUniformLocation_rbhj9i_k$(this.program_1, 'uAlpha');
    return true;
  };
  protoOf(Toy3DShader).beginFrame_cfci30_k$ = function (clearR, clearG, clearB, lightX, lightY, lightZ, skyR, skyG, skyB, groundR, groundG, groundB) {
    GLES20_getInstance().glClearColor_a82sfp_k$(clearR, clearG, clearB, 1.0);
    GLES20_getInstance().glClear_8kshy8_k$(16640);
    GLES20_getInstance().glEnable_q3vl8g_k$(2929);
    GLES20_getInstance().glEnable_q3vl8g_k$(2884);
    GLES20_getInstance().glEnable_q3vl8g_k$(3042);
    GLES20_getInstance().glBlendFunc_riuqo0_k$(770, 771);
    GLES20_getInstance().glUseProgram_3uu8hm_k$(this.program_1);
    // Inline function 'kotlin.math.sqrt' call
    var x = lightX * lightX + lightY * lightY + lightZ * lightZ;
    var tmp$ret$0 = Math.sqrt(x);
    var len = coerceAtLeast(tmp$ret$0, 0.001);
    GLES20_getInstance().glUniform3f_g37r5e_k$(this.uLightDir_1, lightX / len, lightY / len, lightZ / len);
    GLES20_getInstance().glUniform3f_g37r5e_k$(this.uSkyAmbient_1, skyR, skyG, skyB);
    GLES20_getInstance().glUniform3f_g37r5e_k$(this.uGroundAmbient_1, groundR, groundG, groundB);
  };
  protoOf(Toy3DShader).beginFrame$default_6w91bu_k$ = function (clearR, clearG, clearB, lightX, lightY, lightZ, skyR, skyG, skyB, groundR, groundG, groundB, $super) {
    skyR = skyR === VOID ? 0.96 : skyR;
    skyG = skyG === VOID ? 0.98 : skyG;
    skyB = skyB === VOID ? 1.0 : skyB;
    groundR = groundR === VOID ? 0.56 : groundR;
    groundG = groundG === VOID ? 0.62 : groundG;
    groundB = groundB === VOID ? 0.52 : groundB;
    var tmp;
    if ($super === VOID) {
      this.beginFrame_cfci30_k$(clearR, clearG, clearB, lightX, lightY, lightZ, skyR, skyG, skyB, groundR, groundG, groundB);
      tmp = Unit_instance;
    } else {
      tmp = $super.beginFrame_cfci30_k$.call(this, clearR, clearG, clearB, lightX, lightY, lightZ, skyR, skyG, skyB, groundR, groundG, groundB);
    }
    return tmp;
  };
  protoOf(Toy3DShader).draw_hf1erm_k$ = function (mesh, modelMatrix, r, g, b, alpha, emissive, specular, shininess, rimStrength, cullFace, depthWrite) {
    if (this.program_1 === 0)
      return Unit_instance;
    if (cullFace) {
      GLES20_getInstance().glEnable_q3vl8g_k$(2884);
    } else {
      GLES20_getInstance().glDisable_ujkf17_k$(2884);
    }
    GLES20_getInstance().glDepthMask_n18mjv_k$(depthWrite);
    Mat4_instance.multiply_elucws_k$(this.tmpMVP_1, this.viewProjMatrix_1, modelMatrix);
    Mat4_instance.computeNormalMatrix3x3_qmj74x_k$(modelMatrix, this.tmpInv_1, this.tmpTrans_1, this.tmpNorm9__1);
    GLES20_getInstance().glUniformMatrix4fv_h206v3_k$(this.uMVPMatrix_1, 1, false, this.tmpMVP_1, 0);
    GLES20_getInstance().glUniformMatrix3fv_p2jn1a_k$(this.uNormalMatrix_1, 1, false, this.tmpNorm9__1, 0);
    GLES20_getInstance().glUniform3f_g37r5e_k$(this.uColor_1, r, g, b);
    GLES20_getInstance().glUniform1f_8p51is_k$(this.uAlpha_1, alpha);
    GLES20_getInstance().glUniform1f_8p51is_k$(this.uEmissive_1, emissive);
    GLES20_getInstance().glUniform1f_8p51is_k$(this.uSpecular_1, specular);
    GLES20_getInstance().glUniform1f_8p51is_k$(this.uShininess_1, shininess);
    GLES20_getInstance().glUniform1f_8p51is_k$(this.uRimStrength_1, rimStrength);
    mesh.vertexBuffer_1.position_zan741_k$(0);
    GLES20_getInstance().glEnableVertexAttribArray_2ul0t7_k$(this.aPosition_1);
    GLES20_getInstance().glVertexAttribPointer_bjl7wf_k$(this.aPosition_1, 3, 5126, false, 24, mesh.vertexBuffer_1);
    mesh.vertexBuffer_1.position_zan741_k$(3);
    GLES20_getInstance().glEnableVertexAttribArray_2ul0t7_k$(this.aNormal_1);
    GLES20_getInstance().glVertexAttribPointer_bjl7wf_k$(this.aNormal_1, 3, 5126, false, 24, mesh.vertexBuffer_1);
    mesh.indexBuffer_1.position_zan741_k$(0);
    GLES20_getInstance().glDrawElements_e7l4_k$(4, mesh.indexCount_1, 5123, mesh.indexBuffer_1);
    if (!depthWrite) {
      GLES20_getInstance().glDepthMask_n18mjv_k$(true);
    }
    if (!cullFace) {
      GLES20_getInstance().glEnable_q3vl8g_k$(2884);
    }
  };
  protoOf(Toy3DShader).draw$default_fwjqr_k$ = function (mesh, modelMatrix, r, g, b, alpha, emissive, specular, shininess, rimStrength, cullFace, depthWrite, $super) {
    alpha = alpha === VOID ? 1.0 : alpha;
    emissive = emissive === VOID ? 0.0 : emissive;
    specular = specular === VOID ? 0.16 : specular;
    shininess = shininess === VOID ? 24.0 : shininess;
    rimStrength = rimStrength === VOID ? 0.24 : rimStrength;
    cullFace = cullFace === VOID ? true : cullFace;
    depthWrite = depthWrite === VOID ? true : depthWrite;
    var tmp;
    if ($super === VOID) {
      this.draw_hf1erm_k$(mesh, modelMatrix, r, g, b, alpha, emissive, specular, shininess, rimStrength, cullFace, depthWrite);
      tmp = Unit_instance;
    } else {
      tmp = $super.draw_hf1erm_k$.call(this, mesh, modelMatrix, r, g, b, alpha, emissive, specular, shininess, rimStrength, cullFace, depthWrite);
    }
    return tmp;
  };
  protoOf(Toy3DShader).buildModel_dde7n0_k$ = function (tx, ty, tz, rx, ry, rz, sx, sy, sz, parent, out) {
    var local = parent == null ? out : this.tmpModel_1;
    Mat4_instance.identity_ok4jii_k$(local);
    if (!(tx === 0.0) || !(ty === 0.0) || !(tz === 0.0)) {
      Mat4_instance.translate_uj48wy_k$(local, tx, ty, tz);
    }
    if (!(ry === 0.0)) {
      Mat4_instance.rotateY_ogrg5u_k$(local, ry);
    }
    if (!(rx === 0.0)) {
      Mat4_instance.rotateX_pg0r6b_k$(local, rx);
    }
    if (!(rz === 0.0)) {
      Mat4_instance.rotateZ_nhi55d_k$(local, rz);
    }
    if (!(sx === 1.0) || !(sy === 1.0) || !(sz === 1.0)) {
      Mat4_instance.scale_ss3niy_k$(local, sx, sy, sz);
    }
    if (!(parent == null)) {
      Mat4_instance.multiply_elucws_k$(out, parent, local);
    }
    return out;
  };
  protoOf(Toy3DShader).buildModel$default_5tt3gh_k$ = function (tx, ty, tz, rx, ry, rz, sx, sy, sz, parent, out, $super) {
    tx = tx === VOID ? 0.0 : tx;
    ty = ty === VOID ? 0.0 : ty;
    tz = tz === VOID ? 0.0 : tz;
    rx = rx === VOID ? 0.0 : rx;
    ry = ry === VOID ? 0.0 : ry;
    rz = rz === VOID ? 0.0 : rz;
    sx = sx === VOID ? 1.0 : sx;
    sy = sy === VOID ? 1.0 : sy;
    sz = sz === VOID ? 1.0 : sz;
    parent = parent === VOID ? null : parent;
    out = out === VOID ? new Float32Array(16) : out;
    return $super === VOID ? this.buildModel_dde7n0_k$(tx, ty, tz, rx, ry, rz, sx, sy, sz, parent, out) : $super.buildModel_dde7n0_k$.call(this, tx, ty, tz, rx, ry, rz, sx, sy, sz, parent, out);
  };
  function Mat4() {
  }
  protoOf(Mat4).create_md4cuc_k$ = function () {
    // Inline function 'kotlin.apply' call
    var this_0 = new Float32Array(16);
    // Inline function 'com.example.threed.Mat4.create.<anonymous>' call
    Matrix_instance.setIdentityM_4d1nr1_k$(this_0, 0);
    return this_0;
  };
  protoOf(Mat4).identity_ok4jii_k$ = function (m) {
    Matrix_instance.setIdentityM_4d1nr1_k$(m, 0);
  };
  protoOf(Mat4).perspective_1r2ivg_k$ = function (m, fovYDeg, aspect, near, far) {
    Matrix_instance.perspectiveM_fgtdhb_k$(m, 0, fovYDeg, coerceAtLeast(aspect, 0.1), near, far);
  };
  protoOf(Mat4).lookAt_psuj0e_k$ = function (m, eyeX, eyeY, eyeZ, centerX, centerY, centerZ, upX, upY, upZ) {
    Matrix_instance.setLookAtM_kmn00h_k$(m, 0, eyeX, eyeY, eyeZ, centerX, centerY, centerZ, upX, upY, upZ);
  };
  protoOf(Mat4).lookAt$default_bcm2f1_k$ = function (m, eyeX, eyeY, eyeZ, centerX, centerY, centerZ, upX, upY, upZ, $super) {
    upX = upX === VOID ? 0.0 : upX;
    upY = upY === VOID ? 1.0 : upY;
    upZ = upZ === VOID ? 0.0 : upZ;
    var tmp;
    if ($super === VOID) {
      this.lookAt_psuj0e_k$(m, eyeX, eyeY, eyeZ, centerX, centerY, centerZ, upX, upY, upZ);
      tmp = Unit_instance;
    } else {
      tmp = $super.lookAt_psuj0e_k$.call(this, m, eyeX, eyeY, eyeZ, centerX, centerY, centerZ, upX, upY, upZ);
    }
    return tmp;
  };
  protoOf(Mat4).multiply_elucws_k$ = function (out, lhs, rhs) {
    Matrix_instance.multiplyMM_ccf4jw_k$(out, 0, lhs, 0, rhs, 0);
  };
  protoOf(Mat4).translate_uj48wy_k$ = function (m, x, y, z) {
    Matrix_instance.translateM_ut3c6v_k$(m, 0, x, y, z);
  };
  protoOf(Mat4).rotateX_pg0r6b_k$ = function (m, angleDeg) {
    if (!(angleDeg === 0.0)) {
      Matrix_instance.rotateM_lgvr26_k$(m, 0, angleDeg, 1.0, 0.0, 0.0);
    }
  };
  protoOf(Mat4).rotateY_ogrg5u_k$ = function (m, angleDeg) {
    if (!(angleDeg === 0.0)) {
      Matrix_instance.rotateM_lgvr26_k$(m, 0, angleDeg, 0.0, 1.0, 0.0);
    }
  };
  protoOf(Mat4).rotateZ_nhi55d_k$ = function (m, angleDeg) {
    if (!(angleDeg === 0.0)) {
      Matrix_instance.rotateM_lgvr26_k$(m, 0, angleDeg, 0.0, 0.0, 1.0);
    }
  };
  protoOf(Mat4).scale_ss3niy_k$ = function (m, x, y, z) {
    Matrix_instance.scaleM_1j733v_k$(m, 0, x, y, z);
  };
  protoOf(Mat4).computeNormalMatrix3x3_qmj74x_k$ = function (model, tmpInv, tmpTrans, out9) {
    var ok = Matrix_instance.invertM_lp63wp_k$(tmpInv, 0, model, 0);
    if (!ok) {
      out9[0] = 1.0;
      out9[1] = 0.0;
      out9[2] = 0.0;
      out9[3] = 0.0;
      out9[4] = 1.0;
      out9[5] = 0.0;
      out9[6] = 0.0;
      out9[7] = 0.0;
      out9[8] = 1.0;
      return Unit_instance;
    }
    Matrix_instance.transposeM_s1tq04_k$(tmpTrans, 0, tmpInv, 0);
    out9[0] = tmpTrans[0];
    out9[1] = tmpTrans[1];
    out9[2] = tmpTrans[2];
    out9[3] = tmpTrans[4];
    out9[4] = tmpTrans[5];
    out9[5] = tmpTrans[6];
    out9[6] = tmpTrans[8];
    out9[7] = tmpTrans[9];
    out9[8] = tmpTrans[10];
  };
  protoOf(Mat4).projectToScreen_e9v3ts_k$ = function (wx, wy, wz, viewProj, viewportW, viewportH) {
    var cx = viewProj[0] * wx + viewProj[4] * wy + viewProj[8] * wz + viewProj[12];
    var cy = viewProj[1] * wx + viewProj[5] * wy + viewProj[9] * wz + viewProj[13];
    var cz = viewProj[2] * wx + viewProj[6] * wy + viewProj[10] * wz + viewProj[14];
    var cw = viewProj[3] * wx + viewProj[7] * wy + viewProj[11] * wz + viewProj[15];
    if (cw <= 0.001)
      return null;
    var ndcX = cx / cw;
    var ndcY = cy / cw;
    var ndcZ = cz / cw;
    var sx = (ndcX * 0.5 + 0.5) * viewportW;
    var sy = (0.5 - ndcY * 0.5) * viewportH;
    return new ScreenPoint(sx, sy, ndcZ);
  };
  protoOf(Mat4).orbitEye_jkodl3_k$ = function (yawDeg, pitchDeg, distance, targetX, targetY, targetZ) {
    var yawRad = rad(yawDeg);
    var pitchRad = rad(pitchDeg);
    // Inline function 'kotlin.math.cos' call
    var horiz = distance * Math.cos(pitchRad);
    // Inline function 'kotlin.math.sin' call
    var x = targetX + horiz * Math.sin(yawRad);
    // Inline function 'kotlin.math.sin' call
    var y = targetY + distance * Math.sin(pitchRad);
    // Inline function 'kotlin.math.cos' call
    var z = targetZ + horiz * Math.cos(yawRad);
    // Inline function 'kotlin.floatArrayOf' call
    return new Float32Array([x, y, z]);
  };
  var Mat4_instance;
  function Mat4_getInstance() {
    return Mat4_instance;
  }
  function ScreenPoint(x, y, ndcZ) {
    this.x_1 = x;
    this.y_1 = y;
    this.ndcZ_1 = ndcZ;
  }
  protoOf(ScreenPoint).toString = function () {
    return 'ScreenPoint(x=' + this.x_1 + ', y=' + this.y_1 + ', ndcZ=' + this.ndcZ_1 + ')';
  };
  protoOf(ScreenPoint).hashCode = function () {
    var result = getNumberHashCode(this.x_1);
    result = imul(result, 31) + getNumberHashCode(this.y_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.ndcZ_1) | 0;
    return result;
  };
  protoOf(ScreenPoint).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ScreenPoint))
      return false;
    var tmp0_other_with_cast = other instanceof ScreenPoint ? other : THROW_CCE();
    if (!equals(this.x_1, tmp0_other_with_cast.x_1))
      return false;
    if (!equals(this.y_1, tmp0_other_with_cast.y_1))
      return false;
    if (!equals(this.ndcZ_1, tmp0_other_with_cast.ndcZ_1))
      return false;
    return true;
  };
  function Companion_9() {
    this.STRIDE_BYTES_1 = 24;
  }
  var Companion_instance_9;
  function Companion_getInstance_9() {
    return Companion_instance_9;
  }
  function Mesh3D(vertices, indices) {
    var tmp = this;
    // Inline function 'kotlin.apply' call
    var this_0 = Companion_instance_16.allocateDirect_a6806m_k$(imul(vertices.length, 4)).order_6jz78_k$(Companion_instance_15.nativeOrder_spqstz_k$()).asFloatBuffer_mbqwgm_k$();
    // Inline function 'com.example.threed.Mesh3D.vertexBuffer.<anonymous>' call
    this_0.put_ov77xj_k$(vertices);
    this_0.position_zan741_k$(0);
    tmp.vertexBuffer_1 = this_0;
    var tmp_0 = this;
    // Inline function 'kotlin.apply' call
    var this_1 = Companion_instance_16.allocateDirect_a6806m_k$(imul(indices.length, 2)).order_6jz78_k$(Companion_instance_15.nativeOrder_spqstz_k$()).asShortBuffer_nal7pm_k$();
    // Inline function 'com.example.threed.Mesh3D.indexBuffer.<anonymous>' call
    this_1.put_7rgds7_k$(indices);
    this_1.position_zan741_k$(0);
    tmp_0.indexBuffer_1 = this_1;
    this.indexCount_1 = indices.length;
  }
  function createSphere($this, latBands, lonBands) {
    var verts = ArrayList_init_$Create$_0(imul(imul(latBands + 1 | 0, lonBands + 1 | 0), 6));
    var idx = ArrayList_init_$Create$_0(imul(imul(latBands, lonBands), 6));
    var inductionVariable = 0;
    if (inductionVariable <= latBands)
      do {
        var lat = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var theta = lat * 3.141592653589793 / latBands;
        // Inline function 'kotlin.math.sin' call
        var sinT = Math.sin(theta);
        // Inline function 'kotlin.math.cos' call
        var cosT = Math.cos(theta);
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= lonBands)
          do {
            var lon = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var phi = lon * 2.0 * 3.141592653589793 / lonBands;
            // Inline function 'kotlin.math.sin' call
            var sinP = Math.sin(phi);
            // Inline function 'kotlin.math.cos' call
            var cosP = Math.cos(phi);
            var x = cosP * sinT;
            var y = cosT;
            var z = sinP * sinT;
            verts.add_utx5q5_k$(x);
            verts.add_utx5q5_k$(y);
            verts.add_utx5q5_k$(z);
            verts.add_utx5q5_k$(x);
            verts.add_utx5q5_k$(y);
            verts.add_utx5q5_k$(z);
          }
           while (!(lon === lonBands));
      }
       while (!(lat === latBands));
    var stride = lonBands + 1 | 0;
    var inductionVariable_1 = 0;
    if (inductionVariable_1 < latBands)
      do {
        var lat_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var inductionVariable_2 = 0;
        if (inductionVariable_2 < lonBands)
          do {
            var lon_0 = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var first = toShort(imul(lat_0, stride) + lon_0 | 0);
            var second = toShort(imul(lat_0 + 1 | 0, stride) + lon_0 | 0);
            idx.add_utx5q5_k$(first);
            idx.add_utx5q5_k$(toShort(first + 1 | 0));
            idx.add_utx5q5_k$(second);
            idx.add_utx5q5_k$(second);
            idx.add_utx5q5_k$(toShort(first + 1 | 0));
            idx.add_utx5q5_k$(toShort(second + 1 | 0));
          }
           while (inductionVariable_2 < lonBands);
      }
       while (inductionVariable_1 < latBands);
    return new Mesh3D(toFloatArray(verts), toShortArray(idx));
  }
  function createBox($this) {
    // Inline function 'kotlin.floatArrayOf' call
    var tmp = new Float32Array([0.0, 0.0, 1.0]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_0 = new Float32Array([-0.5, -0.5, 0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_1 = new Float32Array([0.5, -0.5, 0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_2 = new Float32Array([0.5, 0.5, 0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$7 = [tmp_0, tmp_1, tmp_2, new Float32Array([-0.5, 0.5, 0.5])];
    var tmp_3 = new FaceSpec(tmp, tmp$ret$7);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_4 = new Float32Array([0.0, 0.0, -1.0]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_5 = new Float32Array([0.5, -0.5, -0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_6 = new Float32Array([-0.5, -0.5, -0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_7 = new Float32Array([-0.5, 0.5, -0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$15 = [tmp_5, tmp_6, tmp_7, new Float32Array([0.5, 0.5, -0.5])];
    var tmp_8 = new FaceSpec(tmp_4, tmp$ret$15);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_9 = new Float32Array([1.0, 0.0, 0.0]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_10 = new Float32Array([0.5, -0.5, 0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_11 = new Float32Array([0.5, -0.5, -0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_12 = new Float32Array([0.5, 0.5, -0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$23 = [tmp_10, tmp_11, tmp_12, new Float32Array([0.5, 0.5, 0.5])];
    var tmp_13 = new FaceSpec(tmp_9, tmp$ret$23);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_14 = new Float32Array([-1.0, 0.0, 0.0]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_15 = new Float32Array([-0.5, -0.5, -0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_16 = new Float32Array([-0.5, -0.5, 0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_17 = new Float32Array([-0.5, 0.5, 0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$31 = [tmp_15, tmp_16, tmp_17, new Float32Array([-0.5, 0.5, -0.5])];
    var tmp_18 = new FaceSpec(tmp_14, tmp$ret$31);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_19 = new Float32Array([0.0, 1.0, 0.0]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_20 = new Float32Array([-0.5, 0.5, 0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_21 = new Float32Array([0.5, 0.5, 0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_22 = new Float32Array([0.5, 0.5, -0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$39 = [tmp_20, tmp_21, tmp_22, new Float32Array([-0.5, 0.5, -0.5])];
    var tmp_23 = new FaceSpec(tmp_19, tmp$ret$39);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_24 = new Float32Array([0.0, -1.0, 0.0]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_25 = new Float32Array([-0.5, -0.5, -0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_26 = new Float32Array([0.5, -0.5, -0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_27 = new Float32Array([0.5, -0.5, 0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$47 = [tmp_25, tmp_26, tmp_27, new Float32Array([-0.5, -0.5, 0.5])];
    var faces = listOf_0([tmp_3, tmp_8, tmp_13, tmp_18, tmp_23, new FaceSpec(tmp_24, tmp$ret$47)]);
    var verts = ArrayList_init_$Create$_0(imul(faces.get_size_woubt6_k$(), 24));
    var idx = ArrayList_init_$Create$_0(imul(faces.get_size_woubt6_k$(), 6));
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s = faces.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var item = _iterator__ex2g4s.next_20eer_k$();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      // Inline function 'com.example.threed.SolaceMeshes.createBox.<anonymous>' call
      var f = checkIndexOverflow(_unary__edvuaz);
      var base = toShort(imul(f, 4));
      var indexedObject = item.pts_1;
      var inductionVariable = 0;
      var last = indexedObject.length;
      while (inductionVariable < last) {
        var p = indexedObject[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        verts.add_utx5q5_k$(p[0]);
        verts.add_utx5q5_k$(p[1]);
        verts.add_utx5q5_k$(p[2]);
        verts.add_utx5q5_k$(item.n_1[0]);
        verts.add_utx5q5_k$(item.n_1[1]);
        verts.add_utx5q5_k$(item.n_1[2]);
      }
      idx.add_utx5q5_k$(base);
      idx.add_utx5q5_k$(toShort(base + 1 | 0));
      idx.add_utx5q5_k$(toShort(base + 2 | 0));
      idx.add_utx5q5_k$(base);
      idx.add_utx5q5_k$(toShort(base + 2 | 0));
      idx.add_utx5q5_k$(toShort(base + 3 | 0));
    }
    return new Mesh3D(toFloatArray(verts), toShortArray(idx));
  }
  function FaceSpec(n, pts) {
    this.n_1 = n;
    this.pts_1 = pts;
  }
  function createFrustumCylinder($this, bottomR, topR, segments) {
    var verts = ArrayList_init_$Create$();
    var idx = ArrayList_init_$Create$();
    var slope = bottomR - topR;
    // Inline function 'kotlin.math.sqrt' call
    var x = 1.0 + slope * slope;
    var invLen = 1.0 / Math.sqrt(x);
    var sideStart = 0;
    var inductionVariable = 0;
    if (inductionVariable <= segments)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = i * 2.0 * 3.141592653589793 / segments;
        // Inline function 'kotlin.math.cos' call
        var c = Math.cos(a);
        // Inline function 'kotlin.math.sin' call
        var s = Math.sin(a);
        var nx = c * invLen;
        var ny = slope * invLen;
        var nz = s * invLen;
        verts.add_utx5q5_k$(bottomR * c);
        verts.add_utx5q5_k$(0.0);
        verts.add_utx5q5_k$(bottomR * s);
        verts.add_utx5q5_k$(nx);
        verts.add_utx5q5_k$(ny);
        verts.add_utx5q5_k$(nz);
        verts.add_utx5q5_k$(topR * c);
        verts.add_utx5q5_k$(1.0);
        verts.add_utx5q5_k$(topR * s);
        verts.add_utx5q5_k$(nx);
        verts.add_utx5q5_k$(ny);
        verts.add_utx5q5_k$(nz);
      }
       while (!(i === segments));
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < segments)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var b0 = toShort(sideStart + imul(i_0, 2) | 0);
        var t0 = toShort(b0 + 1 | 0);
        var b1 = toShort(b0 + 2 | 0);
        var t1 = toShort(b0 + 3 | 0);
        idx.add_utx5q5_k$(b0);
        idx.add_utx5q5_k$(t0);
        idx.add_utx5q5_k$(b1);
        idx.add_utx5q5_k$(b1);
        idx.add_utx5q5_k$(t0);
        idx.add_utx5q5_k$(t1);
      }
       while (inductionVariable_0 < segments);
    var topCenter = toShort(verts.get_size_woubt6_k$() / 6 | 0);
    verts.add_utx5q5_k$(0.0);
    verts.add_utx5q5_k$(1.0);
    verts.add_utx5q5_k$(0.0);
    verts.add_utx5q5_k$(0.0);
    verts.add_utx5q5_k$(1.0);
    verts.add_utx5q5_k$(0.0);
    var inductionVariable_1 = 0;
    if (inductionVariable_1 <= segments)
      do {
        var i_1 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var a_0 = i_1 * 2.0 * 3.141592653589793 / segments;
        // Inline function 'kotlin.math.cos' call
        var tmp$ret$3 = Math.cos(a_0);
        verts.add_utx5q5_k$(topR * tmp$ret$3);
        verts.add_utx5q5_k$(1.0);
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$4 = Math.sin(a_0);
        verts.add_utx5q5_k$(topR * tmp$ret$4);
        verts.add_utx5q5_k$(0.0);
        verts.add_utx5q5_k$(1.0);
        verts.add_utx5q5_k$(0.0);
      }
       while (!(i_1 === segments));
    var inductionVariable_2 = 0;
    if (inductionVariable_2 < segments)
      do {
        var i_2 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        idx.add_utx5q5_k$(topCenter);
        idx.add_utx5q5_k$(toShort(((topCenter + 1 | 0) + i_2 | 0) + 1 | 0));
        idx.add_utx5q5_k$(toShort((topCenter + 1 | 0) + i_2 | 0));
      }
       while (inductionVariable_2 < segments);
    var botCenter = toShort(verts.get_size_woubt6_k$() / 6 | 0);
    verts.add_utx5q5_k$(0.0);
    verts.add_utx5q5_k$(0.0);
    verts.add_utx5q5_k$(0.0);
    verts.add_utx5q5_k$(0.0);
    verts.add_utx5q5_k$(-1.0);
    verts.add_utx5q5_k$(0.0);
    var inductionVariable_3 = 0;
    if (inductionVariable_3 <= segments)
      do {
        var i_3 = inductionVariable_3;
        inductionVariable_3 = inductionVariable_3 + 1 | 0;
        var a_1 = i_3 * 2.0 * 3.141592653589793 / segments;
        // Inline function 'kotlin.math.cos' call
        var tmp$ret$5 = Math.cos(a_1);
        verts.add_utx5q5_k$(bottomR * tmp$ret$5);
        verts.add_utx5q5_k$(0.0);
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$6 = Math.sin(a_1);
        verts.add_utx5q5_k$(bottomR * tmp$ret$6);
        verts.add_utx5q5_k$(0.0);
        verts.add_utx5q5_k$(-1.0);
        verts.add_utx5q5_k$(0.0);
      }
       while (!(i_3 === segments));
    var inductionVariable_4 = 0;
    if (inductionVariable_4 < segments)
      do {
        var i_4 = inductionVariable_4;
        inductionVariable_4 = inductionVariable_4 + 1 | 0;
        idx.add_utx5q5_k$(botCenter);
        idx.add_utx5q5_k$(toShort((botCenter + 1 | 0) + i_4 | 0));
        idx.add_utx5q5_k$(toShort(((botCenter + 1 | 0) + i_4 | 0) + 1 | 0));
      }
       while (inductionVariable_4 < segments);
    return new Mesh3D(toFloatArray(verts), toShortArray(idx));
  }
  function createCone($this, segments) {
    var verts = ArrayList_init_$Create$();
    var idx = ArrayList_init_$Create$();
    var offset = segments === 4 ? 3.141592653589793 / 4.0 : 0.0;
    var inductionVariable = 0;
    if (inductionVariable < segments)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a0 = i * 2.0 * 3.141592653589793 / segments + offset;
        var a1 = (i + 1 | 0) * 2.0 * 3.141592653589793 / segments + offset;
        // Inline function 'kotlin.math.cos' call
        var x0 = Math.cos(a0);
        // Inline function 'kotlin.math.sin' call
        var z0 = Math.sin(a0);
        // Inline function 'kotlin.math.cos' call
        var x1 = Math.cos(a1);
        // Inline function 'kotlin.math.sin' call
        var z1 = Math.sin(a1);
        var midA = (a0 + a1) * 0.5;
        // Inline function 'kotlin.math.cos' call
        var nx = Math.cos(midA) * 0.707;
        var ny = 0.707;
        // Inline function 'kotlin.math.sin' call
        var nz = Math.sin(midA) * 0.707;
        var base = toShort(verts.get_size_woubt6_k$() / 6 | 0);
        verts.add_utx5q5_k$(x0);
        verts.add_utx5q5_k$(0.0);
        verts.add_utx5q5_k$(z0);
        verts.add_utx5q5_k$(nx);
        verts.add_utx5q5_k$(ny);
        verts.add_utx5q5_k$(nz);
        verts.add_utx5q5_k$(0.0);
        verts.add_utx5q5_k$(1.0);
        verts.add_utx5q5_k$(0.0);
        verts.add_utx5q5_k$(nx);
        verts.add_utx5q5_k$(ny);
        verts.add_utx5q5_k$(nz);
        verts.add_utx5q5_k$(x1);
        verts.add_utx5q5_k$(0.0);
        verts.add_utx5q5_k$(z1);
        verts.add_utx5q5_k$(nx);
        verts.add_utx5q5_k$(ny);
        verts.add_utx5q5_k$(nz);
        idx.add_utx5q5_k$(base);
        idx.add_utx5q5_k$(toShort(base + 1 | 0));
        idx.add_utx5q5_k$(toShort(base + 2 | 0));
      }
       while (inductionVariable < segments);
    var botCenter = toShort(verts.get_size_woubt6_k$() / 6 | 0);
    verts.add_utx5q5_k$(0.0);
    verts.add_utx5q5_k$(0.0);
    verts.add_utx5q5_k$(0.0);
    verts.add_utx5q5_k$(0.0);
    verts.add_utx5q5_k$(-1.0);
    verts.add_utx5q5_k$(0.0);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 <= segments)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var a = i_0 * 2.0 * 3.141592653589793 / segments + offset;
        // Inline function 'kotlin.math.cos' call
        var tmp$ret$6 = Math.cos(a);
        verts.add_utx5q5_k$(tmp$ret$6);
        verts.add_utx5q5_k$(0.0);
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$7 = Math.sin(a);
        verts.add_utx5q5_k$(tmp$ret$7);
        verts.add_utx5q5_k$(0.0);
        verts.add_utx5q5_k$(-1.0);
        verts.add_utx5q5_k$(0.0);
      }
       while (!(i_0 === segments));
    var inductionVariable_1 = 0;
    if (inductionVariable_1 < segments)
      do {
        var i_1 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        idx.add_utx5q5_k$(botCenter);
        idx.add_utx5q5_k$(toShort((botCenter + 1 | 0) + i_1 | 0));
        idx.add_utx5q5_k$(toShort(((botCenter + 1 | 0) + i_1 | 0) + 1 | 0));
      }
       while (inductionVariable_1 < segments);
    return new Mesh3D(toFloatArray(verts), toShortArray(idx));
  }
  function createGableRoof($this) {
    var verts = ArrayList_init_$Create$();
    var idx = ArrayList_init_$Create$();
    // Inline function 'kotlin.floatArrayOf' call
    var fl = new Float32Array([-0.5, 0.0, 0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    var fr = new Float32Array([0.5, 0.0, 0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    var bl = new Float32Array([-0.5, 0.0, -0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    var br = new Float32Array([0.5, 0.0, -0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    var ft = new Float32Array([0.0, 1.0, 0.5]);
    // Inline function 'kotlin.floatArrayOf' call
    var bt = new Float32Array([0.0, 1.0, -0.5]);
    createGableRoof$addTri(verts, idx, fl, fr, ft);
    createGableRoof$addTri(verts, idx, br, bl, bt);
    createGableRoof$addTri(verts, idx, fr, br, bt);
    createGableRoof$addTri(verts, idx, fr, bt, ft);
    createGableRoof$addTri(verts, idx, bl, fl, ft);
    createGableRoof$addTri(verts, idx, bl, ft, bt);
    createGableRoof$addTri(verts, idx, bl, br, fr);
    createGableRoof$addTri(verts, idx, bl, fr, fl);
    return new Mesh3D(toFloatArray(verts), toShortArray(idx));
  }
  function createDisc($this, segments) {
    var verts = ArrayList_init_$Create$_0(imul(segments + 2 | 0, 6));
    var idx = ArrayList_init_$Create$_0(imul(segments, 3));
    verts.add_utx5q5_k$(0.0);
    verts.add_utx5q5_k$(0.0);
    verts.add_utx5q5_k$(0.0);
    verts.add_utx5q5_k$(0.0);
    verts.add_utx5q5_k$(1.0);
    verts.add_utx5q5_k$(0.0);
    var inductionVariable = 0;
    if (inductionVariable <= segments)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = i * 2.0 * 3.141592653589793 / segments;
        // Inline function 'kotlin.math.cos' call
        var tmp$ret$0 = Math.cos(a);
        verts.add_utx5q5_k$(tmp$ret$0);
        verts.add_utx5q5_k$(0.0);
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$1 = Math.sin(a);
        verts.add_utx5q5_k$(tmp$ret$1);
        verts.add_utx5q5_k$(0.0);
        verts.add_utx5q5_k$(1.0);
        verts.add_utx5q5_k$(0.0);
      }
       while (!(i === segments));
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < segments)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        idx.add_utx5q5_k$(0);
        idx.add_utx5q5_k$(toShort(i_0 + 2 | 0));
        idx.add_utx5q5_k$(toShort(i_0 + 1 | 0));
      }
       while (inductionVariable_0 < segments);
    return new Mesh3D(toFloatArray(verts), toShortArray(idx));
  }
  function createTorusArc($this, majorSegs, minorSegs, arcRadians, majorR, minorR) {
    var verts = ArrayList_init_$Create$();
    var idx = ArrayList_init_$Create$();
    var inXY = arcRadians < 4.0;
    var inductionVariable = 0;
    if (inductionVariable <= majorSegs)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var u = i / majorSegs * arcRadians;
        // Inline function 'kotlin.math.cos' call
        var cu = Math.cos(u);
        // Inline function 'kotlin.math.sin' call
        var su = Math.sin(u);
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= minorSegs)
          do {
            var j = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var v = j / minorSegs * 2.0 * 3.141592653589793;
            // Inline function 'kotlin.math.cos' call
            var cv = Math.cos(v);
            // Inline function 'kotlin.math.sin' call
            var sv = Math.sin(v);
            var x;
            var y;
            var z;
            var nx;
            var ny;
            var nz;
            if (inXY) {
              x = (majorR + minorR * cv) * cu;
              y = (majorR + minorR * cv) * su;
              z = minorR * sv;
              nx = cv * cu;
              ny = cv * su;
              nz = sv;
            } else {
              x = (majorR + minorR * cv) * cu;
              y = minorR * sv;
              z = (majorR + minorR * cv) * su;
              nx = cv * cu;
              ny = sv;
              nz = cv * su;
            }
            verts.add_utx5q5_k$(x);
            verts.add_utx5q5_k$(y);
            verts.add_utx5q5_k$(z);
            verts.add_utx5q5_k$(nx);
            verts.add_utx5q5_k$(ny);
            verts.add_utx5q5_k$(nz);
          }
           while (!(j === minorSegs));
      }
       while (!(i === majorSegs));
    var stride = minorSegs + 1 | 0;
    var inductionVariable_1 = 0;
    if (inductionVariable_1 < majorSegs)
      do {
        var i_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var inductionVariable_2 = 0;
        if (inductionVariable_2 < minorSegs)
          do {
            var j_0 = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var a = toShort(imul(i_0, stride) + j_0 | 0);
            var b = toShort(imul(i_0 + 1 | 0, stride) + j_0 | 0);
            idx.add_utx5q5_k$(a);
            idx.add_utx5q5_k$(b);
            idx.add_utx5q5_k$(toShort(a + 1 | 0));
            idx.add_utx5q5_k$(toShort(a + 1 | 0));
            idx.add_utx5q5_k$(b);
            idx.add_utx5q5_k$(toShort(b + 1 | 0));
          }
           while (inductionVariable_2 < minorSegs);
      }
       while (inductionVariable_1 < majorSegs);
    return new Mesh3D(toFloatArray(verts), toShortArray(idx));
  }
  function createIslandBase($this, segments) {
    var verts = ArrayList_init_$Create$();
    var idx = ArrayList_init_$Create$();
    var rings = listOf_0([to(0.0, 1.0), to(-0.08, 0.98), to(-0.22, 0.84), to(-0.36, 0.56), to(-0.46, 0.22)]);
    var iterator = rings.iterator_jk1svi_k$();
    var index = 0;
    while (iterator.hasNext_bitz1p_k$()) {
      var rIdx = index;
      index = index + 1 | 0;
      var pair = iterator.next_20eer_k$();
      var ry = pair.component1_7eebsc_k$();
      var rr = pair.component2_7eebsb_k$();
      var inductionVariable = 0;
      if (inductionVariable <= segments)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var a = i * 2.0 * 3.141592653589793 / segments;
          // Inline function 'kotlin.math.sin' call
          var x = a * 5.0 + rIdx * 0.7;
          var facet = 1.0 + 0.035 * Math.sin(x);
          var tmp = rr * facet;
          // Inline function 'kotlin.math.cos' call
          var x_0 = tmp * Math.cos(a);
          var tmp_0 = rr * facet;
          // Inline function 'kotlin.math.sin' call
          var z = tmp_0 * Math.sin(a);
          // Inline function 'kotlin.math.hypot' call
          var y = -ry + 0.2;
          var tmp$ret$3 = hypot(x_0, y);
          var nLen = coerceAtLeast(tmp$ret$3, 0.01);
          verts.add_utx5q5_k$(x_0);
          verts.add_utx5q5_k$(ry);
          verts.add_utx5q5_k$(z);
          verts.add_utx5q5_k$(x_0 / nLen);
          verts.add_utx5q5_k$(-0.38);
          verts.add_utx5q5_k$(z / nLen);
        }
         while (!(i === segments));
    }
    var stride = segments + 1 | 0;
    var inductionVariable_0 = 0;
    var last = rings.get_size_woubt6_k$() - 1 | 0;
    if (inductionVariable_0 < last)
      do {
        var r = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var inductionVariable_1 = 0;
        if (inductionVariable_1 < segments)
          do {
            var i_0 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var a_0 = toShort(imul(r, stride) + i_0 | 0);
            var b = toShort(imul(r + 1 | 0, stride) + i_0 | 0);
            idx.add_utx5q5_k$(a_0);
            idx.add_utx5q5_k$(toShort(a_0 + 1 | 0));
            idx.add_utx5q5_k$(b);
            idx.add_utx5q5_k$(b);
            idx.add_utx5q5_k$(toShort(a_0 + 1 | 0));
            idx.add_utx5q5_k$(toShort(b + 1 | 0));
          }
           while (inductionVariable_1 < segments);
      }
       while (inductionVariable_0 < last);
    var botIdx = toShort(verts.get_size_woubt6_k$() / 6 | 0);
    verts.add_utx5q5_k$(0.0);
    verts.add_utx5q5_k$(-0.49);
    verts.add_utx5q5_k$(0.0);
    verts.add_utx5q5_k$(0.0);
    verts.add_utx5q5_k$(-1.0);
    verts.add_utx5q5_k$(0.0);
    var lastRingStart = imul(rings.get_size_woubt6_k$() - 1 | 0, stride);
    var inductionVariable_2 = 0;
    if (inductionVariable_2 < segments)
      do {
        var i_1 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        idx.add_utx5q5_k$(botIdx);
        idx.add_utx5q5_k$(toShort(lastRingStart + i_1 | 0));
        idx.add_utx5q5_k$(toShort((lastRingStart + i_1 | 0) + 1 | 0));
      }
       while (inductionVariable_2 < segments);
    return new Mesh3D(toFloatArray(verts), toShortArray(idx));
  }
  function createLeafBlade($this) {
    // Inline function 'kotlin.floatArrayOf' call
    var verts = new Float32Array([0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.35, 0.12, -0.22, 0.0, 1.0, 0.0, 1.0, 0.05, 0.0, 0.0, 1.0, 0.0, 0.35, 0.12, 0.22, 0.0, 1.0, 0.0]);
    // Inline function 'kotlin.shortArrayOf' call
    var idx = new Int16Array([0, 1, 2, 0, 2, 3, 0, 2, 1, 0, 3, 2]);
    return new Mesh3D(verts, idx);
  }
  function createGableRoof$addTri(verts, idx, a, b, c) {
    var ux = b[0] - a[0];
    var uy = b[1] - a[1];
    var uz = b[2] - a[2];
    var vx = c[0] - a[0];
    var vy = c[1] - a[1];
    var vz = c[2] - a[2];
    var nx = uy * vz - uz * vy;
    var ny = uz * vx - ux * vz;
    var nz = ux * vy - uy * vx;
    // Inline function 'kotlin.math.sqrt' call
    var x = nx * nx + ny * ny + nz * nz;
    var tmp$ret$0 = Math.sqrt(x);
    var len = coerceAtLeast(tmp$ret$0, 1.0E-5);
    nx = nx / len;
    ny = ny / len;
    nz = nz / len;
    var base = toShort(verts.get_size_woubt6_k$() / 6 | 0);
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var indexedObject = [a, b, c];
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var p = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      verts.add_utx5q5_k$(p[0]);
      verts.add_utx5q5_k$(p[1]);
      verts.add_utx5q5_k$(p[2]);
      verts.add_utx5q5_k$(nx);
      verts.add_utx5q5_k$(ny);
      verts.add_utx5q5_k$(nz);
    }
    idx.add_utx5q5_k$(base);
    idx.add_utx5q5_k$(toShort(base + 1 | 0));
    idx.add_utx5q5_k$(toShort(base + 2 | 0));
  }
  function SolaceMeshes$sphere$delegate$lambda() {
    return createSphere(SolaceMeshes_getInstance(), 16, 22);
  }
  function SolaceMeshes$box$delegate$lambda() {
    return createBox(SolaceMeshes_getInstance());
  }
  function SolaceMeshes$cylinder$delegate$lambda() {
    return createFrustumCylinder(SolaceMeshes_getInstance(), 1.0, 1.0, 18);
  }
  function SolaceMeshes$taperedTrunk$delegate$lambda() {
    return createFrustumCylinder(SolaceMeshes_getInstance(), 1.0, 0.58, 18);
  }
  function SolaceMeshes$taperedTower$delegate$lambda() {
    return createFrustumCylinder(SolaceMeshes_getInstance(), 1.0, 0.62, 16);
  }
  function SolaceMeshes$basketMesh$delegate$lambda() {
    return createFrustumCylinder(SolaceMeshes_getInstance(), 0.76, 1.0, 18);
  }
  function SolaceMeshes$cone$delegate$lambda() {
    return createCone(SolaceMeshes_getInstance(), 18);
  }
  function SolaceMeshes$pyramid4$delegate$lambda() {
    return createCone(SolaceMeshes_getInstance(), 4);
  }
  function SolaceMeshes$gableRoof$delegate$lambda() {
    return createGableRoof(SolaceMeshes_getInstance());
  }
  function SolaceMeshes$disc$delegate$lambda() {
    return createDisc(SolaceMeshes_getInstance(), 28);
  }
  function SolaceMeshes$ring$delegate$lambda() {
    return createTorusArc(SolaceMeshes_getInstance(), 28, 10, 2.0 * 3.141592653589793, 1.0, 0.085);
  }
  function SolaceMeshes$rainbowArc$delegate$lambda() {
    return createTorusArc(SolaceMeshes_getInstance(), 30, 8, 3.141592653589793, 1.0, 0.036);
  }
  function SolaceMeshes$islandBase$delegate$lambda() {
    return createIslandBase(SolaceMeshes_getInstance(), 34);
  }
  function SolaceMeshes$leafBlade$delegate$lambda() {
    return createLeafBlade(SolaceMeshes_getInstance());
  }
  function SolaceMeshes() {
    SolaceMeshes_instance = this;
    var tmp = this;
    tmp.sphere$delegate_1 = lazy(SolaceMeshes$sphere$delegate$lambda);
    var tmp_0 = this;
    tmp_0.box$delegate_1 = lazy(SolaceMeshes$box$delegate$lambda);
    var tmp_1 = this;
    tmp_1.cylinder$delegate_1 = lazy(SolaceMeshes$cylinder$delegate$lambda);
    var tmp_2 = this;
    tmp_2.taperedTrunk$delegate_1 = lazy(SolaceMeshes$taperedTrunk$delegate$lambda);
    var tmp_3 = this;
    tmp_3.taperedTower$delegate_1 = lazy(SolaceMeshes$taperedTower$delegate$lambda);
    var tmp_4 = this;
    tmp_4.basketMesh$delegate_1 = lazy(SolaceMeshes$basketMesh$delegate$lambda);
    var tmp_5 = this;
    tmp_5.cone$delegate_1 = lazy(SolaceMeshes$cone$delegate$lambda);
    var tmp_6 = this;
    tmp_6.pyramid4$delegate_1 = lazy(SolaceMeshes$pyramid4$delegate$lambda);
    var tmp_7 = this;
    tmp_7.gableRoof$delegate_1 = lazy(SolaceMeshes$gableRoof$delegate$lambda);
    var tmp_8 = this;
    tmp_8.disc$delegate_1 = lazy(SolaceMeshes$disc$delegate$lambda);
    var tmp_9 = this;
    tmp_9.ring$delegate_1 = lazy(SolaceMeshes$ring$delegate$lambda);
    var tmp_10 = this;
    tmp_10.rainbowArc$delegate_1 = lazy(SolaceMeshes$rainbowArc$delegate$lambda);
    var tmp_11 = this;
    tmp_11.islandBase$delegate_1 = lazy(SolaceMeshes$islandBase$delegate$lambda);
    var tmp_12 = this;
    tmp_12.leafBlade$delegate_1 = lazy(SolaceMeshes$leafBlade$delegate$lambda);
  }
  protoOf(SolaceMeshes).get_sphere_jlc5p2_k$ = function () {
    var tmp0 = this.sphere$delegate_1;
    // Inline function 'kotlin.getValue' call
    sphere$factory();
    return tmp0.get_value_j01efc_k$();
  };
  protoOf(SolaceMeshes).get_box_18j8ny_k$ = function () {
    var tmp0 = this.box$delegate_1;
    // Inline function 'kotlin.getValue' call
    box$factory();
    return tmp0.get_value_j01efc_k$();
  };
  protoOf(SolaceMeshes).get_cylinder_xg5x27_k$ = function () {
    var tmp0 = this.cylinder$delegate_1;
    // Inline function 'kotlin.getValue' call
    cylinder$factory();
    return tmp0.get_value_j01efc_k$();
  };
  protoOf(SolaceMeshes).get_taperedTrunk_avy49a_k$ = function () {
    var tmp0 = this.taperedTrunk$delegate_1;
    // Inline function 'kotlin.getValue' call
    taperedTrunk$factory();
    return tmp0.get_value_j01efc_k$();
  };
  protoOf(SolaceMeshes).get_taperedTower_avw8kj_k$ = function () {
    var tmp0 = this.taperedTower$delegate_1;
    // Inline function 'kotlin.getValue' call
    taperedTower$factory();
    return tmp0.get_value_j01efc_k$();
  };
  protoOf(SolaceMeshes).get_basketMesh_85p1us_k$ = function () {
    var tmp0 = this.basketMesh$delegate_1;
    // Inline function 'kotlin.getValue' call
    basketMesh$factory();
    return tmp0.get_value_j01efc_k$();
  };
  protoOf(SolaceMeshes).get_cone_wok86k_k$ = function () {
    var tmp0 = this.cone$delegate_1;
    // Inline function 'kotlin.getValue' call
    cone$factory();
    return tmp0.get_value_j01efc_k$();
  };
  protoOf(SolaceMeshes).get_pyramid4_fbjeqb_k$ = function () {
    var tmp0 = this.pyramid4$delegate_1;
    // Inline function 'kotlin.getValue' call
    pyramid4$factory();
    return tmp0.get_value_j01efc_k$();
  };
  protoOf(SolaceMeshes).get_gableRoof_92gjkc_k$ = function () {
    var tmp0 = this.gableRoof$delegate_1;
    // Inline function 'kotlin.getValue' call
    gableRoof$factory();
    return tmp0.get_value_j01efc_k$();
  };
  protoOf(SolaceMeshes).get_disc_wokqu6_k$ = function () {
    var tmp0 = this.disc$delegate_1;
    // Inline function 'kotlin.getValue' call
    disc$factory();
    return tmp0.get_value_j01efc_k$();
  };
  protoOf(SolaceMeshes).get_ring_wotojd_k$ = function () {
    var tmp0 = this.ring$delegate_1;
    // Inline function 'kotlin.getValue' call
    ring$factory();
    return tmp0.get_value_j01efc_k$();
  };
  protoOf(SolaceMeshes).get_rainbowArc_lpfxyz_k$ = function () {
    var tmp0 = this.rainbowArc$delegate_1;
    // Inline function 'kotlin.getValue' call
    rainbowArc$factory();
    return tmp0.get_value_j01efc_k$();
  };
  protoOf(SolaceMeshes).get_islandBase_9wu4nj_k$ = function () {
    var tmp0 = this.islandBase$delegate_1;
    // Inline function 'kotlin.getValue' call
    islandBase$factory();
    return tmp0.get_value_j01efc_k$();
  };
  protoOf(SolaceMeshes).get_leafBlade_rw1vht_k$ = function () {
    var tmp0 = this.leafBlade$delegate_1;
    // Inline function 'kotlin.getValue' call
    leafBlade$factory();
    return tmp0.get_value_j01efc_k$();
  };
  var SolaceMeshes_instance;
  function SolaceMeshes_getInstance() {
    if (SolaceMeshes_instance == null)
      new SolaceMeshes();
    return SolaceMeshes_instance;
  }
  function sphere$factory() {
    return getPropertyCallableRef('sphere', 1, KProperty1, function (receiver) {
      return receiver.get_sphere_jlc5p2_k$();
    }, null);
  }
  function box$factory() {
    return getPropertyCallableRef('box', 1, KProperty1, function (receiver) {
      return receiver.get_box_18j8ny_k$();
    }, null);
  }
  function cylinder$factory() {
    return getPropertyCallableRef('cylinder', 1, KProperty1, function (receiver) {
      return receiver.get_cylinder_xg5x27_k$();
    }, null);
  }
  function taperedTrunk$factory() {
    return getPropertyCallableRef('taperedTrunk', 1, KProperty1, function (receiver) {
      return receiver.get_taperedTrunk_avy49a_k$();
    }, null);
  }
  function taperedTower$factory() {
    return getPropertyCallableRef('taperedTower', 1, KProperty1, function (receiver) {
      return receiver.get_taperedTower_avw8kj_k$();
    }, null);
  }
  function basketMesh$factory() {
    return getPropertyCallableRef('basketMesh', 1, KProperty1, function (receiver) {
      return receiver.get_basketMesh_85p1us_k$();
    }, null);
  }
  function cone$factory() {
    return getPropertyCallableRef('cone', 1, KProperty1, function (receiver) {
      return receiver.get_cone_wok86k_k$();
    }, null);
  }
  function pyramid4$factory() {
    return getPropertyCallableRef('pyramid4', 1, KProperty1, function (receiver) {
      return receiver.get_pyramid4_fbjeqb_k$();
    }, null);
  }
  function gableRoof$factory() {
    return getPropertyCallableRef('gableRoof', 1, KProperty1, function (receiver) {
      return receiver.get_gableRoof_92gjkc_k$();
    }, null);
  }
  function disc$factory() {
    return getPropertyCallableRef('disc', 1, KProperty1, function (receiver) {
      return receiver.get_disc_wokqu6_k$();
    }, null);
  }
  function ring$factory() {
    return getPropertyCallableRef('ring', 1, KProperty1, function (receiver) {
      return receiver.get_ring_wotojd_k$();
    }, null);
  }
  function rainbowArc$factory() {
    return getPropertyCallableRef('rainbowArc', 1, KProperty1, function (receiver) {
      return receiver.get_rainbowArc_lpfxyz_k$();
    }, null);
  }
  function islandBase$factory() {
    return getPropertyCallableRef('islandBase', 1, KProperty1, function (receiver) {
      return receiver.get_islandBase_9wu4nj_k$();
    }, null);
  }
  function leafBlade$factory() {
    return getPropertyCallableRef('leafBlade', 1, KProperty1, function (receiver) {
      return receiver.get_leafBlade_rw1vht_k$();
    }, null);
  }
  function Apple3DPlacement(id, wx, wy, wz, r, g, b, harvested, scale, popAgeSec) {
    scale = scale === VOID ? 1.0 : scale;
    popAgeSec = popAgeSec === VOID ? null : popAgeSec;
    this.id_1 = id;
    this.wx_1 = wx;
    this.wy_1 = wy;
    this.wz_1 = wz;
    this.r_1 = r;
    this.g_1 = g;
    this.b_1 = b;
    this.harvested_1 = harvested;
    this.scale_1 = scale;
    this.popAgeSec_1 = popAgeSec;
  }
  protoOf(Apple3DPlacement).toString = function () {
    return 'Apple3DPlacement(id=' + this.id_1 + ', wx=' + this.wx_1 + ', wy=' + this.wy_1 + ', wz=' + this.wz_1 + ', r=' + this.r_1 + ', g=' + this.g_1 + ', b=' + this.b_1 + ', harvested=' + this.harvested_1 + ', scale=' + this.scale_1 + ', popAgeSec=' + this.popAgeSec_1 + ')';
  };
  protoOf(Apple3DPlacement).hashCode = function () {
    var result = getStringHashCode(this.id_1);
    result = imul(result, 31) + getNumberHashCode(this.wx_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.wy_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.wz_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.r_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.g_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.b_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.harvested_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.scale_1) | 0;
    result = imul(result, 31) + (this.popAgeSec_1 == null ? 0 : getNumberHashCode(this.popAgeSec_1)) | 0;
    return result;
  };
  protoOf(Apple3DPlacement).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Apple3DPlacement))
      return false;
    var tmp0_other_with_cast = other instanceof Apple3DPlacement ? other : THROW_CCE();
    if (!(this.id_1 === tmp0_other_with_cast.id_1))
      return false;
    if (!equals(this.wx_1, tmp0_other_with_cast.wx_1))
      return false;
    if (!equals(this.wy_1, tmp0_other_with_cast.wy_1))
      return false;
    if (!equals(this.wz_1, tmp0_other_with_cast.wz_1))
      return false;
    if (!equals(this.r_1, tmp0_other_with_cast.r_1))
      return false;
    if (!equals(this.g_1, tmp0_other_with_cast.g_1))
      return false;
    if (!equals(this.b_1, tmp0_other_with_cast.b_1))
      return false;
    if (!(this.harvested_1 === tmp0_other_with_cast.harvested_1))
      return false;
    if (!equals(this.scale_1, tmp0_other_with_cast.scale_1))
      return false;
    if (!equals(this.popAgeSec_1, tmp0_other_with_cast.popAgeSec_1))
      return false;
    return true;
  };
  function CanopyBlob(cx, cy, cz, rx, ry, rz, greenShade) {
    this.cx_1 = cx;
    this.cy_1 = cy;
    this.cz_1 = cz;
    this.rx_1 = rx;
    this.ry_1 = ry;
    this.rz_1 = rz;
    this.greenShade_1 = greenShade;
  }
  protoOf(CanopyBlob).toString = function () {
    return 'CanopyBlob(cx=' + this.cx_1 + ', cy=' + this.cy_1 + ', cz=' + this.cz_1 + ', rx=' + this.rx_1 + ', ry=' + this.ry_1 + ', rz=' + this.rz_1 + ', greenShade=' + this.greenShade_1 + ')';
  };
  protoOf(CanopyBlob).hashCode = function () {
    var result = getNumberHashCode(this.cx_1);
    result = imul(result, 31) + getNumberHashCode(this.cy_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.cz_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.rx_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.ry_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.rz_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.greenShade_1) | 0;
    return result;
  };
  protoOf(CanopyBlob).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CanopyBlob))
      return false;
    var tmp0_other_with_cast = other instanceof CanopyBlob ? other : THROW_CCE();
    if (!equals(this.cx_1, tmp0_other_with_cast.cx_1))
      return false;
    if (!equals(this.cy_1, tmp0_other_with_cast.cy_1))
      return false;
    if (!equals(this.cz_1, tmp0_other_with_cast.cz_1))
      return false;
    if (!equals(this.rx_1, tmp0_other_with_cast.rx_1))
      return false;
    if (!equals(this.ry_1, tmp0_other_with_cast.ry_1))
      return false;
    if (!equals(this.rz_1, tmp0_other_with_cast.rz_1))
      return false;
    if (!equals(this.greenShade_1, tmp0_other_with_cast.greenShade_1))
      return false;
    return true;
  };
  function projectOntoOuterCanopy($this, dx, dy, dz, outwardOffset) {
    // Inline function 'kotlin.math.sqrt' call
    var x = dx * dx + dy * dy + dz * dz;
    var tmp$ret$0 = Math.sqrt(x);
    var len = coerceAtLeast(tmp$ret$0, 1.0E-5);
    var ux = dx / len;
    var uy = dy / len;
    var uz = dz / len;
    var ox = 0.0;
    var oy = 0.36;
    var oz = 0.0;
    var tMax = 0.35;
    var _iterator__ex2g4s = $this.TREE_CANOPY_BLOBS_1.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var b = _iterator__ex2g4s.next_20eer_k$();
      var mx = (ox - b.cx_1) / b.rx_1;
      var my = (oy - b.cy_1) / b.ry_1;
      var mz = (oz - b.cz_1) / b.rz_1;
      var vx = ux / b.rx_1;
      var vy = uy / b.ry_1;
      var vz = uz / b.rz_1;
      var a = vx * vx + vy * vy + vz * vz;
      var bb = mx * vx + my * vy + mz * vz;
      var c = mx * mx + my * my + mz * mz - 1.0;
      var disc = bb * bb - a * c;
      if (disc >= 0.0 && a > 1.0E-6) {
        var tmp = -bb;
        // Inline function 'kotlin.math.sqrt' call
        var tExit = (tmp + Math.sqrt(disc)) / a;
        if (tExit > tMax)
          tMax = tExit;
      }
    }
    var t = tMax + outwardOffset;
    var px = ox + ux * t;
    var py = oy + uy * t;
    var pz = oz + uz * t;
    var guard = 0;
    while ($this.minNormalizedCanopyDistance_t3qbci_k$(px, py, pz) < 1.11 && guard < 10) {
      t = t + 0.008;
      px = ox + ux * t;
      py = oy + uy * t;
      pz = oz + uz * t;
      guard = guard + 1 | 0;
    }
    return new Triple(px, py, pz);
  }
  function projectOntoOuterCanopy$default($this, dx, dy, dz, outwardOffset, $super) {
    outwardOffset = outwardOffset === VOID ? 0.048 : outwardOffset;
    return projectOntoOuterCanopy($this, dx, dy, dz, outwardOffset);
  }
  function buildCanopyAttachmentPoints($this, maxCount) {
    var result = ArrayList_init_$Create$_0(maxCount);
    var _iterator__ex2g4s = $this.PRIMARY_APPLE_DIRS_1.iterator_jk1svi_k$();
    $l$loop: while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var dir = _iterator__ex2g4s.next_20eer_k$();
      if (result.get_size_woubt6_k$() >= maxCount)
        break $l$loop;
      result.add_utx5q5_k$(projectOntoOuterCanopy$default($this, dir.first_1, dir.second_1, dir.third_1));
    }
    var goldenAngle = 2.3999632;
    var idx = 0;
    while (result.get_size_woubt6_k$() < maxCount && idx < 400) {
      var t = ((idx % 48 | 0) + 0.5) / 48.0;
      var phi = idx * goldenAngle + 1.85;
      var yNorm = 0.86 - 1.32 * t;
      // Inline function 'kotlin.math.sqrt' call
      var x = coerceAtLeast_0(1.0 - yNorm * yNorm, 0.06);
      var ringR = Math.sqrt(x);
      // Inline function 'kotlin.math.cos' call
      var tmp = Math.cos(phi) * ringR;
      var tmp_0 = yNorm;
      // Inline function 'kotlin.math.sin' call
      var tmp$ret$2 = Math.sin(phi);
      var cand = projectOntoOuterCanopy$default($this, tmp, tmp_0, tmp$ret$2 * ringR);
      var tmp$ret$3;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_1;
        if (isInterface(result, Collection)) {
          tmp_1 = result.isEmpty_y1axqb_k$();
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          tmp$ret$3 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s_0 = result.iterator_jk1svi_k$();
        while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
          var element = _iterator__ex2g4s_0.next_20eer_k$();
          // Inline function 'com.example.threed.Solace3DParts.buildCanopyAttachmentPoints.<anonymous>' call
          var ddx = element.first_1 - cand.first_1;
          var ddy = element.second_1 - cand.second_1;
          var ddz = element.third_1 - cand.third_1;
          if (ddx * ddx + ddy * ddy + ddz * ddz < 0.155 * 0.155) {
            tmp$ret$3 = true;
            break $l$block_0;
          }
        }
        tmp$ret$3 = false;
      }
      var tooClose = tmp$ret$3;
      if (!tooClose) {
        result.add_utx5q5_k$(cand);
      }
      idx = idx + 1 | 0;
    }
    return result;
  }
  function drawBunny3D($this, shader, root, breath, tailWag, eyeScaleY, cheerAmt, timeSec) {
    var body = shader.buildModel$default_5tt3gh_k$(0.0, 0.16 * breath, 0.0, VOID, VOID, VOID, 0.19, 0.17 * breath, 0.18, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), body, 0.99, 0.98, 0.96, VOID, VOID, 0.12, VOID, 0.3);
    var belly = shader.buildModel$default_5tt3gh_k$(0.0, 0.15, 0.1, VOID, VOID, VOID, 0.11, 0.11, 0.09, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), belly, 1.0, 0.95, 0.96, VOID, VOID, 0.05);
    var _iterator__ex2g4s = listOf_0([-1.0, 1.0]).iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var s = _iterator__ex2g4s.next_20eer_k$();
      var foot = shader.buildModel$default_5tt3gh_k$(s * 0.1, 0.045, 0.09, VOID, s * 14.0, VOID, 0.065, 0.045, 0.1, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), foot, 0.99, 0.98, 0.96);
      var paw = shader.buildModel$default_5tt3gh_k$(s * 0.08, 0.15, 0.16, VOID, VOID, VOID, 0.042, 0.042, 0.045, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), paw, 0.99, 0.98, 0.96);
    }
    // Inline function 'kotlin.math.sin' call
    var x = tailWag * 0.05;
    var tmp$ret$0 = Math.sin(x);
    var tail = shader.buildModel$default_5tt3gh_k$(tmp$ret$0 * 0.025, 0.11, -0.18, VOID, VOID, VOID, 0.072, 0.072, 0.072, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), tail, 1.0, 1.0, 1.0);
    var headY = 0.37 + (breath - 1.0) * 0.25;
    var head = shader.buildModel$default_5tt3gh_k$(0.0, headY, 0.03, VOID, VOID, VOID, 0.165, 0.15, 0.155, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), head, 0.99, 0.98, 0.96, VOID, VOID, 0.14, VOID, 0.32);
    var tmp;
    if (cheerAmt > 0.01) {
      // Inline function 'kotlin.math.sin' call
      var x_0 = timeSec * 18.0;
      tmp = Math.sin(x_0) * 14.0;
    } else {
      // Inline function 'kotlin.math.sin' call
      var x_1 = timeSec * 2.1;
      tmp = Math.sin(x_1) * 3.5;
    }
    var earWiggle = tmp;
    var _iterator__ex2g4s_0 = listOf_0([-1.0, 1.0]).iterator_jk1svi_k$();
    while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
      var s_0 = _iterator__ex2g4s_0.next_20eer_k$();
      var tmp0_tx = s_0 * 0.075;
      var tmp1_ty = headY + 0.22;
      var tmp2_rz = s_0 * (-14.0 + earWiggle);
      var earM = shader.buildModel$default_5tt3gh_k$(tmp0_tx, tmp1_ty, 0.01, 8.0, VOID, tmp2_rz, 0.048, 0.155, 0.036, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), earM, 0.99, 0.98, 0.96, VOID, VOID, VOID, VOID, 0.3);
      var tmp3_tx = s_0 * 0.075;
      var tmp4_ty = headY + 0.21;
      var tmp5_rz = s_0 * (-14.0 + earWiggle);
      var innerM = shader.buildModel$default_5tt3gh_k$(tmp3_tx, tmp4_ty, 0.028, 8.0, VOID, tmp5_rz, 0.025, 0.105, 0.022, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), innerM, 1.0, 0.72, 0.79);
    }
    var _iterator__ex2g4s_1 = listOf_0([-1.0, 1.0]).iterator_jk1svi_k$();
    while (_iterator__ex2g4s_1.hasNext_bitz1p_k$()) {
      var s_1 = _iterator__ex2g4s_1.next_20eer_k$();
      var cheek = shader.buildModel$default_5tt3gh_k$(s_1 * 0.095, headY - 0.028, 0.135, VOID, VOID, VOID, 0.034, 0.022, 0.022, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), cheek, 1.0, 0.75, 0.82);
      var eye = shader.buildModel$default_5tt3gh_k$(s_1 * 0.058, headY + 0.018, 0.165, VOID, VOID, VOID, 0.023, 0.026 * eyeScaleY, 0.018, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), eye, 0.18, 0.16, 0.12, VOID, VOID, 0.8, 64.0);
    }
    var nose = shader.buildModel$default_5tt3gh_k$(0.0, headY - 0.018, 0.185, VOID, VOID, VOID, 0.024, 0.018, 0.018, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), nose, 1.0, 0.56, 0.66);
  }
  function drawCat3D($this, shader, root, breath, tailWag, eyeScaleY, cheerAmt, timeSec) {
    var body = shader.buildModel$default_5tt3gh_k$(0.0, 0.16 * breath, 0.0, VOID, VOID, VOID, 0.18, 0.17 * breath, 0.17, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), body, 0.96, 0.7, 0.42, VOID, VOID, VOID, VOID, 0.28);
    var chest = shader.buildModel$default_5tt3gh_k$(0.0, 0.15, 0.105, VOID, VOID, VOID, 0.1, 0.11, 0.08, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), chest, 1.0, 0.95, 0.87);
    var _iterator__ex2g4s = listOf_0([-1.0, 1.0]).iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var s = _iterator__ex2g4s.next_20eer_k$();
      var foot = shader.buildModel$default_5tt3gh_k$(s * 0.09, 0.042, 0.09, VOID, VOID, VOID, 0.058, 0.042, 0.075, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), foot, 0.96, 0.7, 0.42);
    }
    var tailRoot = shader.buildModel$default_5tt3gh_k$(0.0, 0.1, -0.15, VOID, tailWag, VOID, VOID, VOID, VOID, root);
    var inductionVariable = 0;
    if (inductionVariable < 4)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var t = i / 3.0;
        // Inline function 'kotlin.math.sin' call
        var x = t * 1.6;
        var tmp$ret$0 = Math.sin(x);
        var seg = shader.buildModel$default_5tt3gh_k$(tmp$ret$0 * 0.06, t * 0.2, -t * 0.12, VOID, VOID, VOID, 0.042, 0.048, 0.042, tailRoot);
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), seg, 0.91, 0.59, 0.29);
      }
       while (inductionVariable < 4);
    var headY = 0.37 + (breath - 1.0) * 0.25;
    var head = shader.buildModel$default_5tt3gh_k$(0.0, headY, 0.025, VOID, VOID, VOID, 0.17, 0.15, 0.16, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), head, 0.96, 0.7, 0.42, VOID, VOID, VOID, VOID, 0.28);
    var muzzle = shader.buildModel$default_5tt3gh_k$(0.0, headY - 0.035, 0.135, VOID, VOID, VOID, 0.085, 0.055, 0.065, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), muzzle, 1.0, 0.95, 0.87);
    var _iterator__ex2g4s_0 = listOf_0([-1.0, 1.0]).iterator_jk1svi_k$();
    while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
      var s_0 = _iterator__ex2g4s_0.next_20eer_k$();
      var ear = shader.buildModel$default_5tt3gh_k$(s_0 * 0.105, headY + 0.11, 0.01, VOID, VOID, -s_0 * 18.0, 0.065, 0.13, 0.045, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_cone_wok86k_k$(), ear, 0.96, 0.7, 0.42);
      var inner = shader.buildModel$default_5tt3gh_k$(s_0 * 0.105, headY + 0.11, 0.035, VOID, VOID, -s_0 * 18.0, 0.036, 0.082, 0.025, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_cone_wok86k_k$(), inner, 1.0, 0.72, 0.79);
      var eye = shader.buildModel$default_5tt3gh_k$(s_0 * 0.065, headY + 0.012, 0.165, VOID, VOID, VOID, 0.024, 0.026 * eyeScaleY, 0.018, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), eye, 0.18, 0.16, 0.12, VOID, VOID, 0.8, 64.0);
    }
    var _iterator__ex2g4s_1 = listOf_0([-0.04, 0.0, 0.04]).iterator_jk1svi_k$();
    while (_iterator__ex2g4s_1.hasNext_bitz1p_k$()) {
      var sxOff = _iterator__ex2g4s_1.next_20eer_k$();
      var st = shader.buildModel$default_5tt3gh_k$(sxOff, headY + 0.11, 0.115, 30.0, VOID, VOID, 0.016, 0.045, 0.016, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), st, 0.85, 0.51, 0.17);
    }
    var nose = shader.buildModel$default_5tt3gh_k$(0.0, headY - 0.018, 0.195, VOID, VOID, VOID, 0.022, 0.016, 0.016, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), nose, 1.0, 0.56, 0.66);
  }
  function drawFox3D($this, shader, root, breath, tailWag, eyeScaleY, cheerAmt, timeSec) {
    var body = shader.buildModel$default_5tt3gh_k$(0.0, 0.16 * breath, 0.0, VOID, VOID, VOID, 0.17, 0.17 * breath, 0.17, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), body, 0.94, 0.48, 0.17, VOID, VOID, VOID, VOID, 0.28);
    var chest = shader.buildModel$default_5tt3gh_k$(0.0, 0.15, 0.1, VOID, VOID, VOID, 0.105, 0.115, 0.085, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), chest, 1.0, 1.0, 1.0);
    var _iterator__ex2g4s = listOf_0([-1.0, 1.0]).iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var s = _iterator__ex2g4s.next_20eer_k$();
      var foot = shader.buildModel$default_5tt3gh_k$(s * 0.088, 0.042, 0.09, VOID, VOID, VOID, 0.056, 0.042, 0.075, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), foot, 0.42, 0.23, 0.12);
    }
    var tmp0_tz = -0.17;
    var tmp1_ry = 25.0 + tailWag;
    var tmp2_rx = -35.0;
    var tailBase = shader.buildModel$default_5tt3gh_k$(0.04, 0.12, tmp0_tz, tmp2_rx, tmp1_ry, VOID, VOID, VOID, VOID, root);
    var tailBody = shader.buildModel$default_5tt3gh_k$(0.0, 0.11, -0.05, VOID, VOID, VOID, 0.078, 0.155, 0.078, tailBase);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), tailBody, 0.94, 0.48, 0.17);
    var tailTip = shader.buildModel$default_5tt3gh_k$(0.0, 0.24, -0.05, VOID, VOID, VOID, 0.052, 0.068, 0.052, tailBase);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), tailTip, 1.0, 1.0, 1.0);
    var headY = 0.37 + (breath - 1.0) * 0.25;
    var head = shader.buildModel$default_5tt3gh_k$(0.0, headY, 0.025, VOID, VOID, VOID, 0.165, 0.145, 0.16, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), head, 0.94, 0.48, 0.17, VOID, VOID, VOID, VOID, 0.28);
    var snout = shader.buildModel$default_5tt3gh_k$(0.0, headY - 0.032, 0.15, 86.0, VOID, VOID, 0.075, 0.11, 0.06, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_cone_wok86k_k$(), snout, 1.0, 1.0, 1.0);
    var _iterator__ex2g4s_0 = listOf_0([-1.0, 1.0]).iterator_jk1svi_k$();
    while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
      var s_0 = _iterator__ex2g4s_0.next_20eer_k$();
      var cheek = shader.buildModel$default_5tt3gh_k$(s_0 * 0.095, headY - 0.035, 0.1, VOID, VOID, VOID, 0.075, 0.048, 0.065, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), cheek, 1.0, 1.0, 1.0);
      var ear = shader.buildModel$default_5tt3gh_k$(s_0 * 0.105, headY + 0.105, 0.01, VOID, VOID, -s_0 * 22.0, 0.068, 0.145, 0.045, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_cone_wok86k_k$(), ear, 0.94, 0.48, 0.17);
      var inner = shader.buildModel$default_5tt3gh_k$(s_0 * 0.105, headY + 0.105, 0.036, VOID, VOID, -s_0 * 22.0, 0.038, 0.092, 0.025, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_cone_wok86k_k$(), inner, 0.24, 0.16, 0.12);
      var eye = shader.buildModel$default_5tt3gh_k$(s_0 * 0.064, headY + 0.015, 0.162, VOID, VOID, VOID, 0.023, 0.026 * eyeScaleY, 0.018, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), eye, 0.2, 0.14, 0.1, VOID, VOID, 0.8, 64.0);
    }
    var nose = shader.buildModel$default_5tt3gh_k$(0.0, headY - 0.034, 0.255, VOID, VOID, VOID, 0.025, 0.02, 0.02, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), nose, 0.22, 0.15, 0.11, VOID, VOID, 0.6);
  }
  function drawExtraPet3D(kind, shader, root, breath, wag, eyeY) {
    function part(mesh, x, y, z, sx, sy, sz, c, rx, rz, shine) {
      var m = shader.buildModel$default_5tt3gh_k$(x, y, z, rx || 0.0, VOID, rz || 0.0, sx, sy, sz, root);
      shader.draw$default_fwjqr_k$(mesh, m, c[0], c[1], c[2], VOID, VOID, shine || VOID, shine ? 64.0 : VOID, 0.2);
    }
    var M = SolaceMeshes_getInstance(), S = M.get_sphere_jlc5p2_k$(), C = M.get_cone_wok86k_k$();
    var hy = 0.38 + (breath - 1.0) * 0.25;
    var white = [0.97, 0.96, 0.92], black = [0.14, 0.14, 0.16], orange = [1.0, 0.62, 0.16], pink = [1.0, 0.64, 0.7];
    var eyeAt = function (dx, y, z) { part(S, dx, y, z, 0.021, 0.026 * eyeY, 0.018, [0.08, 0.07, 0.08], 0, 0, 0.8); };
    for (var i = 0; i < 2; i++) {
      var s = i ? 1.0 : -1.0;
      if (kind === 3) {
        part(S, s * 0.105, 0.05, 0.09, 0.072, 0.055, 0.085, black);
        part(S, s * 0.155, 0.19, 0.04, 0.058, 0.1, 0.062, black, 0, s * 28.0);
        part(S, s * 0.125, hy + 0.13, -0.01, 0.062, 0.062, 0.04, black);
        part(S, s * 0.066, hy + 0.012, 0.128, 0.046, 0.056, 0.03, black, 0, s * 35.0);
        part(S, s * 0.063, hy + 0.018, 0.163, 0.018, 0.021 * eyeY, 0.012, white);
        part(S, s * 0.061, hy + 0.017, 0.174, 0.01, 0.012 * eyeY, 0.008, black);
        part(S, s * 0.108, hy - 0.045, 0.115, 0.028, 0.018, 0.012, pink);
      } else if (kind === 4) {
        part(S, s * 0.085, 0.028, 0.085, 0.07, 0.026, 0.09, orange);
        part(S, s * 0.17, 0.2, 0.0, 0.034, 0.13, 0.07, [0.16, 0.22, 0.34], 0, s * (24.0 + wag * 0.9));
        part(S, s * 0.055, hy - 0.002, 0.108, 0.062, 0.066, 0.05, white);
        eyeAt(s * 0.058, hy + 0.012, 0.16);
        part(S, s * 0.098, hy - 0.04, 0.128, 0.022, 0.015, 0.012, pink);
      } else {
        part(S, s * 0.07, 0.028, 0.1, 0.04, 0.026, 0.06, orange);
        part(S, s * 0.165, 0.2, -0.01, 0.052, 0.135, 0.095, [0.45, 0.29, 0.17], 0, s * (14.0 + wag * 0.5));
        part(C, s * 0.108, hy + 0.135, 0.0, 0.052, 0.115, 0.042, [0.5, 0.33, 0.2], 0, -s * 30.0);
        part(S, s * 0.064, hy + 0.012, 0.118, 0.07, 0.072, 0.038, white);
        part(S, s * 0.062, hy + 0.012, 0.155, 0.036, 0.04 * eyeY, 0.014, orange);
        part(S, s * 0.061, hy + 0.012, 0.168, 0.021, 0.025 * eyeY, 0.01, black, 0, 0, 0.8);
      }
    }
    if (kind === 3) {
      part(S, 0.0, 0.17 * breath, 0.0, 0.17, 0.175 * breath, 0.155, white);
      part(S, 0.0, 0.215, -0.01, 0.178, 0.075, 0.163, black);
      part(S, 0.0, hy, 0.02, 0.172, 0.155, 0.155, white);
      part(S, 0.0, hy - 0.045, 0.158, 0.06, 0.042, 0.035, white);
      part(S, 0.0, hy - 0.03, 0.192, 0.024, 0.017, 0.014, black, 0, 0, 0.6);
    } else if (kind === 4) {
      part(S, 0.0, 0.2 * breath, 0.0, 0.158, 0.21 * breath, 0.14, [0.16, 0.22, 0.34]);
      part(S, 0.0, 0.18 * breath, 0.052, 0.12, 0.165 * breath, 0.105, white);
      part(S, 0.0, hy + 0.01, 0.01, 0.148, 0.14, 0.138, [0.16, 0.22, 0.34]);
      part(C, 0.0, hy - 0.035, 0.178, 0.04, 0.085, 0.032, orange, 90.0, 0);
    } else {
      part(S, 0.0, 0.2 * breath, 0.0, 0.17, 0.2 * breath, 0.15, [0.6, 0.41, 0.24]);
      part(S, 0.0, 0.16 * breath, 0.06, 0.118, 0.135 * breath, 0.1, [0.96, 0.87, 0.67]);
      part(S, 0.0, hy, 0.0, 0.17, 0.14, 0.14, [0.6, 0.41, 0.24]);
      part(C, 0.0, hy - 0.045, 0.165, 0.03, 0.06, 0.026, orange, 150.0, 0);
    }
  }
  function atan2Duck($this, dx, dz) {
    // Inline function 'kotlin.math.atan2' call
    var y = -dz;
    return Math.atan2(y, dx);
  }
  function drawPondAndDucks$drawSplashAt($timeSec, $shader, root, rx, rz, phaseOffset) {
    var inductionVariable = 0;
    if (inductionVariable < 2)
      do {
        var ringIdx = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var p = ($timeSec * 0.95 + phaseOffset + ringIdx * 0.5) % 1.0;
        var rad = 0.03 + p * 0.13;
        var alpha = (1.0 - p) * 0.75;
        var rm = $shader.buildModel$default_5tt3gh_k$(rx, 0.016, rz, VOID, VOID, VOID, rad, 0.28, rad, root);
        $shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_ring_wotojd_k$(), rm, 0.9, 0.97, 1.0, alpha, 0.45, VOID, VOID, VOID, VOID, false);
      }
       while (inductionVariable < 2);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < 3)
      do {
        var drop = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var dp = ($timeSec * 1.8 + drop * 0.33) % 1.0;
        // Inline function 'kotlin.math.sin' call
        var x = dp * 3.141592653589793;
        var dy = 0.02 + Math.sin(x) * 0.075;
        var dx = rx + (drop - 1 | 0) * 0.028 * dp;
        var dz = rz + (drop === 1 ? 0.02 : -0.018) * dp;
        var dm = $shader.buildModel$default_5tt3gh_k$(dx, dy, dz, VOID, VOID, VOID, 0.012, 0.012, 0.012, root);
        $shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), dm, 0.86, 0.96, 1.0, 1.0 - dp * 0.7, 0.35);
      }
       while (inductionVariable_0 < 3);
  }
  function Solace3DParts$CANOPY_ATTACHMENT_POINTS$delegate$lambda() {
    return buildCanopyAttachmentPoints(Solace3DParts_getInstance(), 60);
  }
  function Solace3DParts() {
    Solace3DParts_instance = this;
    this.TREE_CANOPY_BLOBS_1 = listOf_0([new CanopyBlob(0.0, 0.42, 0.0, 0.48, 0.48 * 0.88, 0.48, 0.64), new CanopyBlob(-0.3, 0.3, 0.16, 0.34, 0.34 * 0.88, 0.34, 0.73), new CanopyBlob(0.3, 0.3, 0.16, 0.34, 0.34 * 0.88, 0.34, 0.7), new CanopyBlob(-0.22, 0.32, -0.24, 0.33, 0.33 * 0.88, 0.33, 0.67), new CanopyBlob(0.24, 0.32, -0.22, 0.33, 0.33 * 0.88, 0.33, 0.73), new CanopyBlob(0.0, 0.64, 0.04, 0.34, 0.34 * 0.88, 0.34, 0.76), new CanopyBlob(0.0, 0.22, 0.28, 0.28, 0.28 * 0.88, 0.28, 0.72)]);
    this.PRIMARY_APPLE_DIRS_1 = listOf_0([new Triple(-0.44, 0.48, 0.76), new Triple(0.45, 0.44, 0.77), new Triple(-0.74, 0.14, 0.66), new Triple(0.72, 0.18, 0.67), new Triple(-0.56, -0.2, 0.8), new Triple(0.58, -0.18, 0.79), new Triple(-0.08, 0.66, 0.75), new Triple(0.11, -0.18, 0.98), new Triple(-0.92, 0.06, 0.39), new Triple(0.9, 0.08, 0.43), new Triple(-0.32, 0.82, 0.47), new Triple(0.34, 0.78, 0.52)]);
    var tmp = this;
    tmp.CANOPY_ATTACHMENT_POINTS$delegate_1 = lazy(Solace3DParts$CANOPY_ATTACHMENT_POINTS$delegate$lambda);
  }
  protoOf(Solace3DParts).get_CANOPY_ATTACHMENT_POINTS_8ery33_k$ = function () {
    var tmp0 = this.CANOPY_ATTACHMENT_POINTS$delegate_1;
    // Inline function 'kotlin.getValue' call
    CANOPY_ATTACHMENT_POINTS$factory();
    return tmp0.get_value_j01efc_k$();
  };
  protoOf(Solace3DParts).minNormalizedCanopyDistance_t3qbci_k$ = function (x, y, z) {
    var minD = 3.4028235E38;
    var _iterator__ex2g4s = this.TREE_CANOPY_BLOBS_1.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var b = _iterator__ex2g4s.next_20eer_k$();
      var dx = (x - b.cx_1) / b.rx_1;
      var dy = (y - b.cy_1) / b.ry_1;
      var dz = (z - b.cz_1) / b.rz_1;
      // Inline function 'kotlin.math.sqrt' call
      var x_0 = dx * dx + dy * dy + dz * dz;
      var d = Math.sqrt(x_0);
      if (d < minD)
        minD = d;
    }
    return minD;
  };
  protoOf(Solace3DParts).companionProportionScale_8v4s9n_k$ = function (companion) {
    var tmp;
    switch (companion.ordinal_1) {
      case 0:
        tmp = 0.62;
        break;
      case 1:
        tmp = 0.64;
        break;
      case 2:
        tmp = 0.66;
        break;
      case 3:
        tmp = 0.66;
        break;
      case 4:
      case 5:
        tmp = 0.64;
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  };
  protoOf(Solace3DParts).drawShadowDisc_77rcy9_k$ = function (shader, x, y, z, radiusX, radiusZ, alpha) {
    var m = shader.buildModel$default_5tt3gh_k$(x, y, z, VOID, VOID, VOID, radiusX, 1.0, radiusZ);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_disc_wokqu6_k$(), m, 0.12, 0.24, 0.1, alpha, VOID, 0.0, VOID, 0.0, VOID, false);
  };
  protoOf(Solace3DParts).drawShadowDisc$default_93p8v_k$ = function (shader, x, y, z, radiusX, radiusZ, alpha, $super) {
    radiusZ = radiusZ === VOID ? radiusX : radiusZ;
    alpha = alpha === VOID ? 0.22 : alpha;
    var tmp;
    if ($super === VOID) {
      this.drawShadowDisc_77rcy9_k$(shader, x, y, z, radiusX, radiusZ, alpha);
      tmp = Unit_instance;
    } else {
      tmp = $super.drawShadowDisc_77rcy9_k$.call(this, shader, x, y, z, radiusX, radiusZ, alpha);
    }
    return tmp;
  };
  protoOf(Solace3DParts).drawFloatingIsland_sq1flq_k$ = function (shader, radius, turfHeight, timeSec, isNight) {
    var baseM = shader.buildModel$default_5tt3gh_k$(0.0, 0.0, 0.0, VOID, VOID, VOID, radius, radius * 0.92, radius);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_islandBase_9wu4nj_k$(), baseM, isNight ? 0.36 : 0.56, isNight ? 0.28 : 0.4, isNight ? 0.24 : 0.26, VOID, VOID, 0.04, VOID, 0.14);
    var turfRim = shader.buildModel$default_5tt3gh_k$(0.0, -0.02, 0.0, VOID, VOID, VOID, radius * 1.01, turfHeight, radius * 1.01);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), turfRim, isNight ? 0.22 : 0.38, isNight ? 0.44 : 0.72, isNight ? 0.26 : 0.35, VOID, VOID, 0.05, VOID, 0.18);
    var backMound = shader.buildModel$default_5tt3gh_k$(-radius * 0.28, turfHeight * 0.35, -radius * 0.25, VOID, VOID, VOID, radius * 0.62, turfHeight * 1.25, radius * 0.52);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), backMound, isNight ? 0.25 : 0.45, isNight ? 0.49 : 0.78, isNight ? 0.29 : 0.4, VOID, VOID, 0.04, VOID, 0.16);
  };
  protoOf(Solace3DParts).drawGardenPathAndFence_m95k53_k$ = function (shader, isNight) {
    var stones = listOf_0([new Triple(-0.62, 0.26, 0.18), new Triple(-0.42, 0.44, 0.16), new Triple(-0.18, 0.58, 0.17), new Triple(0.08, 0.64, 0.15), new Triple(0.32, 0.6, 0.16), new Triple(0.55, 0.5, 0.14)]);
    var _iterator__ex2g4s = stones.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.next_20eer_k$();
      var sx = _destruct__k2r9zo.component1_7eebsc_k$();
      var sz = _destruct__k2r9zo.component2_7eebsb_k$();
      var sr = _destruct__k2r9zo.component3_7eebsa_k$();
      var m = shader.buildModel$default_5tt3gh_k$(sx, 0.145, sz, VOID, VOID, VOID, sr, 0.032, sr * 0.85);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), m, isNight ? 0.52 : 0.9, isNight ? 0.5 : 0.84, isNight ? 0.44 : 0.7, VOID, VOID, 0.12);
    }
    var posts = listOf_0([to(-1.22, -0.45), to(-1.05, -0.62), to(-0.86, -0.76), to(-0.65, -0.86)]);
    var _iterator__ex2g4s_0 = posts.iterator_jk1svi_k$();
    while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
      var _destruct__k2r9zo_0 = _iterator__ex2g4s_0.next_20eer_k$();
      var px = _destruct__k2r9zo_0.component1_7eebsc_k$();
      var pz = _destruct__k2r9zo_0.component2_7eebsb_k$();
      var postM = shader.buildModel$default_5tt3gh_k$(px, 0.2, pz, VOID, VOID, VOID, 0.045, 0.22, 0.045);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), postM, 0.96, 0.94, 0.88, VOID, VOID, 0.12);
      var capM = shader.buildModel$default_5tt3gh_k$(px, 0.31, pz, VOID, VOID, VOID, 0.032, 0.045, 0.032);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_pyramid4_fbjeqb_k$(), capM, 0.96, 0.94, 0.88, VOID, VOID, 0.12);
    }
    var inductionVariable = 0;
    var last = posts.get_size_woubt6_k$() - 1 | 0;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var _destruct__k2r9zo_1 = posts.get_c1px32_k$(i);
        var x0 = _destruct__k2r9zo_1.component1_7eebsc_k$();
        var z0 = _destruct__k2r9zo_1.component2_7eebsb_k$();
        var _destruct__k2r9zo_2 = posts.get_c1px32_k$(i + 1 | 0);
        var x1 = _destruct__k2r9zo_2.component1_7eebsc_k$();
        var z1 = _destruct__k2r9zo_2.component2_7eebsb_k$();
        var mx = (x0 + x1) * 0.5;
        var mz = (z0 + z1) * 0.5;
        var dx = x1 - x0;
        var dz = z1 - z0;
        // Inline function 'kotlin.math.sqrt' call
        var x = dx * dx + dz * dz;
        var len = Math.sqrt(x);
        // Inline function 'kotlin.math.atan2' call
        var y = -dz;
        var tmp$ret$1 = Math.atan2(y, dx);
        var ang = deg(tmp$ret$1);
        var _iterator__ex2g4s_1 = listOf_0([0.16, 0.24]).iterator_jk1svi_k$();
        while (_iterator__ex2g4s_1.hasNext_bitz1p_k$()) {
          var ry = _iterator__ex2g4s_1.next_20eer_k$();
          var railM = shader.buildModel$default_5tt3gh_k$(mx, ry, mz, VOID, ang, VOID, len, 0.025, 0.022);
          shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), railM, 0.94, 0.92, 0.85);
        }
      }
       while (inductionVariable < last);
  };
  protoOf(Solace3DParts).drawCozyHouse_j1xggp_k$ = function (shader, x, y, z, scale, ryDeg, isNight, upgraded, timeSec) {
    this.drawShadowDisc_77rcy9_k$(shader, x, y + 0.01, z, 0.52 * scale, 0.44 * scale, 0.22);
    var root = shader.buildModel$default_5tt3gh_k$(x, y, z, VOID, ryDeg, VOID, scale, scale, scale);
    var plinth = shader.buildModel$default_5tt3gh_k$(0.0, 0.04, 0.0, VOID, VOID, VOID, 0.78, 0.08, 0.64, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), plinth, 0.8, 0.76, 0.67);
    var walls = shader.buildModel$default_5tt3gh_k$(0.0, 0.29, 0.0, VOID, VOID, VOID, 0.72, 0.42, 0.58, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), walls, 1.0, 0.96, 0.84, VOID, VOID, 0.08);
    var roof = shader.buildModel$default_5tt3gh_k$(0.0, 0.48, 0.0, VOID, 90.0, VOID, 0.72, 0.36, 0.86, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_gableRoof_92gjkc_k$(), roof, 0.85, 0.55, 0.3, VOID, VOID, 0.14);
    var ridge = shader.buildModel$default_5tt3gh_k$(0.0, 0.84, 0.0, VOID, VOID, VOID, 0.88, 0.045, 0.055, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), ridge, 0.64, 0.39, 0.19);
    var chimney = shader.buildModel$default_5tt3gh_k$(0.22, 0.74, -0.1, VOID, VOID, VOID, 0.11, 0.28, 0.11, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), chimney, 0.74, 0.69, 0.62);
    var chimTop = shader.buildModel$default_5tt3gh_k$(0.22, 0.89, -0.1, VOID, VOID, VOID, 0.14, 0.04, 0.14, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), chimTop, 0.62, 0.57, 0.51);
    if (upgraded) {
      var inductionVariable = 0;
      if (inductionVariable < 3)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var p = (timeSec * 0.42 + i * 0.33) % 1.0;
          var puffR = 0.042 + p * 0.048;
          var puffY = 0.94 + p * 0.46;
          // Inline function 'kotlin.math.sin' call
          var x_0 = timeSec * 1.4 + i * 2.0;
          var puffX = 0.22 + Math.sin(x_0) * 0.04 + p * 0.06;
          var alpha = (1.0 - p) * 0.68;
          var puffM = shader.buildModel$default_5tt3gh_k$(puffX, puffY, -0.1, VOID, VOID, VOID, puffR, puffR * 0.85, puffR, root);
          shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), puffM, 0.97, 0.98, 1.0, alpha, VOID, 0.02);
        }
         while (inductionVariable < 3);
    }
    var door = shader.buildModel$default_5tt3gh_k$(-0.14, 0.21, 0.295, VOID, VOID, VOID, 0.18, 0.28, 0.03, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), door, 0.54, 0.35, 0.2, VOID, VOID, 0.18);
    var knob = shader.buildModel$default_5tt3gh_k$(-0.08, 0.21, 0.315, VOID, VOID, VOID, 0.018, 0.018, 0.018, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), knob, 1.0, 0.84, 0.32, VOID, 0.25, 0.6);
    var step = shader.buildModel$default_5tt3gh_k$(-0.14, 0.03, 0.35, VOID, VOID, VOID, 0.24, 0.05, 0.1, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), step, 0.78, 0.74, 0.66);
    var winR = isNight ? 1.0 : 0.58;
    var winG = isNight ? 0.85 : 0.85;
    var winB = isNight ? 0.42 : 0.96;
    var winEmissive = isNight ? 0.85 : 0.12;
    var fwFrame = shader.buildModel$default_5tt3gh_k$(0.15, 0.28, 0.292, VOID, VOID, VOID, 0.21, 0.17, 0.026, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), fwFrame, 0.58, 0.38, 0.22);
    var fwGlass = shader.buildModel$default_5tt3gh_k$(0.15, 0.28, 0.304, VOID, VOID, VOID, 0.16, 0.12, 0.016, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), fwGlass, winR, winG, winB, VOID, winEmissive, 0.6);
    var _iterator__ex2g4s = listOf_0([-1.0, 1.0]).iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var sxSign = _iterator__ex2g4s.next_20eer_k$();
      var swFrame = shader.buildModel$default_5tt3gh_k$(sxSign * 0.362, 0.28, 0.0, VOID, VOID, VOID, 0.026, 0.16, 0.18, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), swFrame, 0.58, 0.38, 0.22);
      var swGlass = shader.buildModel$default_5tt3gh_k$(sxSign * 0.372, 0.28, 0.0, VOID, VOID, VOID, 0.016, 0.11, 0.13, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), swGlass, winR, winG, winB, VOID, winEmissive, 0.6);
    }
    var bwFrame = shader.buildModel$default_5tt3gh_k$(0.0, 0.28, -0.292, VOID, VOID, VOID, 0.22, 0.16, 0.026, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), bwFrame, 0.58, 0.38, 0.22);
    var bwGlass = shader.buildModel$default_5tt3gh_k$(0.0, 0.28, -0.304, VOID, VOID, VOID, 0.17, 0.11, 0.016, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), bwGlass, winR, winG, winB, VOID, winEmissive, 0.6);
    if (upgraded) {
      var boxM = shader.buildModel$default_5tt3gh_k$(0.15, 0.17, 0.32, VOID, VOID, VOID, 0.22, 0.05, 0.06, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), boxM, 0.56, 0.36, 0.2);
      var iterator = listOf_0([0.08, 0.15, 0.22]).iterator_jk1svi_k$();
      var index = 0;
      while (iterator.hasNext_bitz1p_k$()) {
        var idx = index;
        index = index + 1 | 0;
        var bx = iterator.next_20eer_k$();
        var col;
        switch (idx) {
          case 0:
            col = new Triple(1.0, 0.58, 0.74);
            break;
          case 1:
            col = new Triple(1.0, 0.84, 0.36);
            break;
          default:
            col = new Triple(1.0, 0.54, 0.42);
            break;
        }
        var flM = shader.buildModel$default_5tt3gh_k$(bx, 0.21, 0.325, VOID, VOID, VOID, 0.028, 0.028, 0.028, root);
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), flM, col.first_1, col.second_1, col.third_1);
      }
      var pLantern = shader.buildModel$default_5tt3gh_k$(-0.01, 0.33, 0.32, VOID, VOID, VOID, 0.024, 0.032, 0.024, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), pLantern, 1.0, 0.86, 0.42, VOID, isNight ? 0.9 : 0.45);
    }
  };
  protoOf(Solace3DParts).drawCompanion3D_mv1ni3_k$ = function (shader, companion, x, y, z, scale, ryDeg, isPaused, cheerAmt, timeSec, walkHopY, sipPitchDeg, walkRollDeg) {
    var effScale = scale * this.companionProportionScale_8v4s9n_k$(companion);
    // Inline function 'kotlin.math.sin' call
    var x_0 = cheerAmt * 3.141592653589793 * 3.0;
    // Inline function 'kotlin.math.abs' call
    var x_1 = Math.sin(x_0);
    var cheerHopY = Math.abs(x_1) * 0.24 * (cheerAmt > 0.01 ? 1.0 : 0.0);
    var totalHopY = cheerHopY + walkHopY;
    var shadowScale = coerceIn(1.0 - totalHopY * 1.1, 0.6, 1.0);
    this.drawShadowDisc_77rcy9_k$(shader, x, y + 0.008, z, 0.22 * effScale * shadowScale, 0.2 * effScale * shadowScale, 0.24);
    // Inline function 'kotlin.math.sin' call
    var x_2 = timeSec * 3.4;
    var breath = 1.0 + Math.sin(x_2) * (isPaused ? 0.018 : 0.038);
    // Inline function 'kotlin.math.sin' call
    var x_3 = timeSec * (isPaused ? 1.8 : 4.8);
    var tailWag = Math.sin(x_3) * (isPaused ? 6.0 : 18.0);
    var blink = timeSec * 0.28 % 1.0 > 0.94;
    var eyeScaleY = isPaused ? 0.16 : blink ? 0.14 : 1.0;
    var squashX = cheerHopY > 0.04 ? 0.94 : 1.0;
    var stretchY = cheerHopY > 0.04 ? 1.08 : 1.0;
    var tmp;
    if (sipPitchDeg > 0.0) {
      // Inline function 'kotlin.math.sin' call
      var x_4 = rad(sipPitchDeg);
      tmp = 0.05 * Math.sin(x_4) * effScale;
    } else {
      tmp = 0.0;
    }
    var sipLift = tmp;
    var root = shader.buildModel$default_5tt3gh_k$(x, y + totalHopY + sipLift, z, sipPitchDeg, ryDeg, walkRollDeg, effScale * squashX, effScale * stretchY, effScale * squashX);
    switch (companion.ordinal_1) {
      case 0:
        drawBunny3D(this, shader, root, breath, tailWag, eyeScaleY, cheerAmt, timeSec);
        break;
      case 1:
        drawCat3D(this, shader, root, breath, tailWag, eyeScaleY, cheerAmt, timeSec);
        break;
      case 2:
        drawFox3D(this, shader, root, breath, tailWag, eyeScaleY, cheerAmt, timeSec);
        break;
      case 3:
      case 4:
      case 5:
        drawExtraPet3D(companion.ordinal_1, shader, root, breath, tailWag, eyeScaleY);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    if (isPaused) {
      var inductionVariable = 0;
      if (inductionVariable < 3)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var p = (timeSec * 0.38 + i * 0.33) % 1.0;
          var zx = 0.14 + p * 0.18;
          var zy = 0.56 + p * 0.32;
          var zs = 0.042 + (1.0 - p) * 0.025;
          var alpha = (1.0 - p) * 0.9;
          var zm = shader.buildModel$default_5tt3gh_k$(zx, zy, 0.05, VOID, p * 25.0, 12.0, zs, zs, zs * 0.45, root);
          shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), zm, 0.54, 0.64, 0.95, alpha, 0.35);
        }
         while (inductionVariable < 3);
    }
  };
  protoOf(Solace3DParts).drawCompanion3D$default_k5t15w_k$ = function (shader, companion, x, y, z, scale, ryDeg, isPaused, cheerAmt, timeSec, walkHopY, sipPitchDeg, walkRollDeg, $super) {
    walkHopY = walkHopY === VOID ? 0.0 : walkHopY;
    sipPitchDeg = sipPitchDeg === VOID ? 0.0 : sipPitchDeg;
    walkRollDeg = walkRollDeg === VOID ? 0.0 : walkRollDeg;
    var tmp;
    if ($super === VOID) {
      this.drawCompanion3D_mv1ni3_k$(shader, companion, x, y, z, scale, ryDeg, isPaused, cheerAmt, timeSec, walkHopY, sipPitchDeg, walkRollDeg);
      tmp = Unit_instance;
    } else {
      tmp = $super.drawCompanion3D_mv1ni3_k$.call(this, shader, companion, x, y, z, scale, ryDeg, isPaused, cheerAmt, timeSec, walkHopY, sipPitchDeg, walkRollDeg);
    }
    return tmp;
  };
  protoOf(Solace3DParts).drawAppleTree3D_tivyka_k$ = function (shader, x, y, z, scale, swayDeg, timeSec, apples, pickedId, newlyGrownId, showBasket, viewportW, viewportH, outAppleHits) {
    var root = shader.buildModel$default_5tt3gh_k$(x, y, z, VOID, VOID, VOID, scale * get_treeGrow(), scale * get_treeGrow(), scale * get_treeGrow());
    this.drawShadowDisc_77rcy9_k$(shader, x, y + 0.01, z, 0.5 * scale, 0.5 * scale, 0.18);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_taperedTrunk_avy49a_k$(), shader.buildModel$default_5tt3gh_k$(VOID, VOID, VOID, VOID, VOID, VOID, 0.12, 0.76, 0.12, root), 0.5, 0.32, 0.19, VOID, VOID, 0.04, VOID, 0.08);
    var top = shader.buildModel$default_5tt3gh_k$(VOID, 0.98, VOID, VOID, VOID, swayDeg * 0.5, VOID, VOID, VOID, root);
    var clumps = ArrayList_init_$Create$();
    // Inline function 'kotlin.floatArrayOf' call
    var tmp$ret$0 = new Float32Array([0.0, 0.0, 0.0, 0.42]);
    clumps.add_utx5q5_k$(tmp$ret$0);
    var inductionVariable = 0;
    if (inductionVariable < 46)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var v = 1.0 - 2.0 * (i + 0.5) / 46;
        // Inline function 'kotlin.math.sqrt' call
        var x_0 = 1.0 - v * v;
        var q = Math.sqrt(x_0);
        var a = i * 2.39996;
        // Inline function 'kotlin.math.cos' call
        var tmp = Math.cos(a) * q * 0.44;
        var tmp_0 = v * 0.29;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$3 = Math.sin(a);
        // Inline function 'kotlin.floatArrayOf' call
        var tmp$ret$4 = new Float32Array([tmp, tmp_0, tmp$ret$3 * q * 0.42, 0.18 + (imul(i, 7) % 5 | 0) * 0.008]);
        clumps.add_utx5q5_k$(tmp$ret$4);
      }
       while (inductionVariable < 46);
    var _iterator__ex2g4s = clumps.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var c = _iterator__ex2g4s.next_20eer_k$();
      var k = (c[1] + 0.29) / 0.58;
      var autumn = get_treeSeason() === 2;
      var winter = get_treeSeason() === 3;
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), shader.buildModel$default_5tt3gh_k$(c[0], c[1], c[2], VOID, VOID, VOID, c[3], c[3], c[3], top), autumn ? 0.72 + 0.2 * k : winter ? 0.24 + 0.16 * k : 0.22 + 0.1 * k, autumn ? 0.32 + 0.3 * k : 0.5 + 0.2 * k, autumn ? 0.12 : winter ? 0.36 + 0.14 * k : 0.28 + 0.04 * k, VOID, VOID, 0.03, VOID, 0.12);
      var high = c[1] > 0.12;
      if (high && winter) {
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), shader.buildModel$default_5tt3gh_k$(c[0], c[1] + c[3] * 0.78, c[2], VOID, VOID, VOID, c[3] * 0.62, c[3] * 0.3, c[3] * 0.62, top), 0.95, 0.97, 1.0, VOID, 0.12);
      }
      if (get_treeSeason() === 0) {
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), shader.buildModel$default_5tt3gh_k$(c[0] * 1.38, c[1] * 1.55, c[2] * 1.38, VOID, VOID, VOID, 0.032, 0.032, 0.032, top), 1.0, 0.76, 0.86, VOID, 0.25);
      }
    }
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s_0 = apples.iterator_jk1svi_k$();
    while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
      var item = _iterator__ex2g4s_0.next_20eer_k$();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      // Inline function 'com.example.threed.Solace3DParts.drawAppleTree3D.<anonymous>' call
      var i_0 = checkIndexOverflow(_unary__edvuaz);
      var v_0 = 0.75 - 1.2 * ((i_0 * 0.618034 + 0.2) % 1.0);
      // Inline function 'kotlin.math.sqrt' call
      var x_1 = 1.0 - v_0 * v_0;
      var q_0 = Math.sqrt(x_1);
      var a_0 = i_0 * 2.39996 + 1.2;
      // Inline function 'kotlin.math.cos' call
      var dx = Math.cos(a_0) * q_0;
      // Inline function 'kotlin.math.sin' call
      var dz = Math.sin(a_0) * q_0;
      var far = 0.0;
      var _iterator__ex2g4s_1 = clumps.iterator_jk1svi_k$();
      while (_iterator__ex2g4s_1.hasNext_bitz1p_k$()) {
        var c_0 = _iterator__ex2g4s_1.next_20eer_k$();
        var dot = dx * c_0[0] + v_0 * c_0[1] + dz * c_0[2];
        var disc = dot * dot - (c_0[0] * c_0[0] + c_0[1] * c_0[1] + c_0[2] * c_0[2] - c_0[3] * c_0[3]);
        if (disc > 0.0) {
          var tmp4 = far;
          // Inline function 'kotlin.math.sqrt' call
          // Inline function 'kotlin.comparisons.maxOf' call
          var b = dot + Math.sqrt(disc);
          far = Math.max(tmp4, b);
        }
      }
      var d = far + 0.025;
      var tmp0_safe_receiver = item.popAgeSec_1;
      var tmp_1;
      if (tmp0_safe_receiver == null) {
        tmp_1 = null;
      } else {
        // Inline function 'kotlin.let' call
        // Inline function 'com.example.threed.Solace3DParts.drawAppleTree3D.<anonymous>.<anonymous>' call
        tmp_1 = coerceIn(tmp0_safe_receiver / 0.8, 0.1, 1.0);
      }
      var tmp1_elvis_lhs = tmp_1;
      var pop = tmp1_elvis_lhs == null ? 1.0 : tmp1_elvis_lhs;
      var m = shader.buildModel$default_5tt3gh_k$(dx * d, v_0 * d, dz * d, VOID, VOID, VOID, pop / get_treeGrow(), pop / get_treeGrow(), pop / get_treeGrow(), top);
      if (outAppleHits == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        // Inline function 'com.example.threed.Solace3DParts.drawAppleTree3D.<anonymous>.<anonymous>' call
        var tmp0_safe_receiver_0 = Mat4_instance.projectToScreen_e9v3ts_k$(m[12], m[13], m[14], shader.viewProjMatrix_1, viewportW, viewportH);
        var tmp_2;
        if (tmp0_safe_receiver_0 == null) {
          tmp_2 = null;
        } else {
          // Inline function 'kotlin.let' call
          // Inline function 'com.example.threed.Solace3DParts.drawAppleTree3D.<anonymous>.<anonymous>.<anonymous>' call
          tmp_2 = outAppleHits.add_utx5q5_k$(to(item, tmp0_safe_receiver_0));
        }
      }
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), shader.buildModel$default_5tt3gh_k$(VOID, VOID, VOID, VOID, VOID, VOID, 0.062, 0.058, 0.062, m), item.r_1, item.g_1, item.b_1, VOID, item.harvested_1 ? 0.0 : 0.1, 0.4, 40.0);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_cylinder_xg5x27_k$(), shader.buildModel$default_5tt3gh_k$(VOID, 0.066, VOID, VOID, VOID, VOID, 0.007, 0.03, 0.007, m), 0.4, 0.26, 0.14);
    }
  };
  protoOf(Solace3DParts).drawDecorItem3D_7ctlcj_k$ = function (shader, item, x, y, z, scale, isNight, timeSec) {
    var root = shader.buildModel$default_5tt3gh_k$(x, y, z, VOID, VOID, VOID, scale, scale, scale);
    switch (item.ordinal_1) {
      case 0:
        this.drawShadowDisc$default_93p8v_k$(shader, x, y + 0.01, z, 0.13 * scale);
        var base = shader.buildModel$default_5tt3gh_k$(0.0, 0.03, 0.0, VOID, VOID, VOID, 0.16, 0.06, 0.16, root);
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), base, 0.6, 0.58, 0.52);
        var post = shader.buildModel$default_5tt3gh_k$(0.0, 0.06, 0.0, VOID, VOID, VOID, 0.045, 0.2, 0.045, root);
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_cylinder_xg5x27_k$(), post, 0.66, 0.64, 0.57);
        var boxFrame = shader.buildModel$default_5tt3gh_k$(0.0, 0.31, 0.0, VOID, VOID, VOID, 0.15, 0.12, 0.15, root);
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), boxFrame, 0.72, 0.7, 0.63);
        var flame = shader.buildModel$default_5tt3gh_k$(0.0, 0.31, 0.0, VOID, VOID, VOID, 0.16, 0.08, 0.16, root);
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), flame, 1.0, 0.84, 0.38, VOID, isNight ? 0.95 : 0.55);
        var roof = shader.buildModel$default_5tt3gh_k$(0.0, 0.37, 0.0, VOID, VOID, VOID, 0.16, 0.13, 0.16, root);
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_pyramid4_fbjeqb_k$(), roof, 0.48, 0.46, 0.4);
        break;
      case 1:
        this.drawShadowDisc$default_93p8v_k$(shader, x, y + 0.01, z, 0.24 * scale, 0.12 * scale);
        var _iterator__ex2g4s = listOf_0([-0.16, 0.16]).iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var lx = _iterator__ex2g4s.next_20eer_k$();
          var _iterator__ex2g4s_0 = listOf_0([-0.07, 0.07]).iterator_jk1svi_k$();
          while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
            var lz = _iterator__ex2g4s_0.next_20eer_k$();
            var leg = shader.buildModel$default_5tt3gh_k$(lx, 0.065, lz, VOID, VOID, VOID, 0.032, 0.13, 0.032, root);
            shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), leg, 0.54, 0.35, 0.2);
          }
          var backPost = shader.buildModel$default_5tt3gh_k$(lx, 0.19, -0.07, VOID, VOID, VOID, 0.032, 0.14, 0.032, root);
          shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), backPost, 0.54, 0.35, 0.2);
        }

        var seat = shader.buildModel$default_5tt3gh_k$(0.0, 0.13, 0.0, VOID, VOID, VOID, 0.42, 0.036, 0.18, root);
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), seat, 0.82, 0.6, 0.32);
        var back = shader.buildModel$default_5tt3gh_k$(0.0, 0.23, -0.07, VOID, VOID, VOID, 0.42, 0.065, 0.032, root);
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), back, 0.73, 0.5, 0.25);
        break;
      case 2:
        // Inline function 'kotlin.math.sin' call

        var x_0 = timeSec * 2.1;
        var sway = Math.sin(x_0) * 7.0;
        var specs = listOf_0([new Triple(-0.13, 0.32, 0.08), new Triple(0.02, 0.43, 0.1), new Triple(0.15, 0.27, 0.075)]);
        var iterator = specs.iterator_jk1svi_k$();
        var index = 0;
        while (iterator.hasNext_bitz1p_k$()) {
          var idx = index;
          index = index + 1 | 0;
          var sp = iterator.next_20eer_k$();
          var fx = sp.component1_7eebsc_k$();
          var fh = sp.component2_7eebsb_k$();
          var fr = sp.component3_7eebsa_k$();
          var flowerRoot = shader.buildModel$default_5tt3gh_k$(fx, 0.0, (idx - 1 | 0) * 0.05, VOID, VOID, sway * ((idx % 2 | 0) === 0 ? 1.0 : -0.8), VOID, VOID, VOID, root);
          var stem = shader.buildModel$default_5tt3gh_k$(VOID, VOID, VOID, VOID, VOID, VOID, 0.015, fh, 0.015, flowerRoot);
          shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_cylinder_xg5x27_k$(), stem, 0.24, 0.52, 0.28);
          var head = shader.buildModel$default_5tt3gh_k$(0.0, fh, 0.02, -14.0, VOID, VOID, VOID, VOID, VOID, flowerRoot);
          var disc = shader.buildModel$default_5tt3gh_k$(VOID, VOID, VOID, VOID, VOID, VOID, fr * 1.15, fr * 1.15, fr * 0.35, head);
          shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), disc, 1.0, 0.83, 0.25);
          var center = shader.buildModel$default_5tt3gh_k$(0.0, 0.0, fr * 0.26, VOID, VOID, VOID, fr * 0.58, fr * 0.58, fr * 0.28, head);
          shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), center, 0.48, 0.29, 0.13);
        }

        break;
      case 3:
        this.drawShadowDisc$default_93p8v_k$(shader, x, y + 0.01, z, 0.3 * scale);
        var trunk = shader.buildModel$default_5tt3gh_k$(VOID, VOID, VOID, VOID, VOID, VOID, 0.058, 0.44, 0.058, root);
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_taperedTrunk_avy49a_k$(), trunk, 0.52, 0.34, 0.22);
        var pinkBlobs = listOf_0([to(new Triple(0.0, 0.58, 0.0), 0.26), to(new Triple(-0.18, 0.46, 0.08), 0.18), to(new Triple(0.18, 0.46, -0.06), 0.18), to(new Triple(0.02, 0.48, 0.17), 0.16), to(new Triple(-0.06, 0.68, -0.04), 0.16)]);
        var iterator_0 = pinkBlobs.iterator_jk1svi_k$();
        var index_0 = 0;
        while (iterator_0.hasNext_bitz1p_k$()) {
          var idx_0 = index_0;
          index_0 = index_0 + 1 | 0;
          var pair = iterator_0.next_20eer_k$();
          var pos = pair.component1_7eebsc_k$();
          var rad = pair.component2_7eebsb_k$();
          var pm = shader.buildModel$default_5tt3gh_k$(pos.first_1, pos.second_1, pos.third_1, VOID, VOID, VOID, rad, rad * 0.88, rad, root);
          shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), pm, 1.0, (idx_0 % 2 | 0) === 0 ? 0.72 : 0.8, (idx_0 % 2 | 0) === 0 ? 0.82 : 0.87, VOID, VOID, VOID, VOID, 0.32);
        }

        var inductionVariable = 0;
        if (inductionVariable < 5)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var p = (timeSec * 0.35 + i * 0.2) % 1.0;
            // Inline function 'kotlin.math.sin' call
            var x_1 = p * 6.0 + i;
            var px = Math.sin(x_1) * 0.18 + (i - 2 | 0) * 0.06;
            var py = 0.52 - p * 0.48;
            // Inline function 'kotlin.math.cos' call
            var x_2 = p * 5.0 + i;
            var pz = Math.cos(x_2) * 0.14;
            // Inline function 'kotlin.math.sin' call
            var x_3 = p * 3.141592653589793;
            var tmp$ret$3 = Math.sin(x_3);
            var alpha = coerceIn(tmp$ret$3, 0.0, 1.0);
            var tmp1_ry = p * 260.0;
            var petM = shader.buildModel$default_5tt3gh_k$(px, py, pz, 35.0, tmp1_ry, VOID, 0.032, 0.032, 0.032, root);
            shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_leafBlade_rw1vht_k$(), petM, 1.0, 0.78, 0.86, alpha, VOID, VOID, VOID, VOID, false);
          }
           while (inductionVariable < 5);
        break;
      case 4:
        this.drawShadowDisc$default_93p8v_k$(shader, x, y + 0.01, z, 0.22 * scale);
        var tower = shader.buildModel$default_5tt3gh_k$(VOID, VOID, VOID, VOID, VOID, VOID, 0.15, 0.56, 0.15, root);
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_taperedTower_avw8kj_k$(), tower, 0.96, 0.91, 0.78);
        var roof_0 = shader.buildModel$default_5tt3gh_k$(0.0, 0.56, 0.0, VOID, VOID, VOID, 0.125, 0.18, 0.125, root);
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_cone_wok86k_k$(), roof_0, 0.85, 0.5, 0.35);
        var door = shader.buildModel$default_5tt3gh_k$(0.0, 0.09, 0.12, VOID, VOID, VOID, 0.07, 0.15, 0.04, root);
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), door, 0.54, 0.35, 0.2);
        var hub = shader.buildModel$default_5tt3gh_k$(0.0, 0.51, 0.125, VOID, VOID, timeSec * 52.0, VOID, VOID, VOID, root);
        var centerCap = shader.buildModel$default_5tt3gh_k$(VOID, VOID, VOID, VOID, VOID, VOID, 0.035, 0.035, 0.04, hub);
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), centerCap, 0.72, 0.52, 0.23);
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 4)
          do {
            var b = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var bladeRoot = shader.buildModel$default_5tt3gh_k$(VOID, VOID, VOID, VOID, VOID, b * 90.0, VOID, VOID, VOID, hub);
            var spar = shader.buildModel$default_5tt3gh_k$(0.0, 0.17, 0.0, VOID, VOID, VOID, 0.022, 0.34, 0.018, bladeRoot);
            shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), spar, 0.72, 0.52, 0.23);
            var sail = shader.buildModel$default_5tt3gh_k$(0.052, 0.22, 0.008, VOID, 14.0, VOID, 0.088, 0.2, 0.012, bladeRoot);
            shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), sail, 1.0, 0.96, 0.85);
          }
           while (inductionVariable_0 < 4);
        break;
      case 5:
        // Inline function 'kotlin.math.sin' call

        var x_4 = timeSec * 1.4;
        var bob = Math.sin(x_4) * 0.08;
        var bRoot = shader.buildModel$default_5tt3gh_k$(0.0, 0.25 + bob, 0.0, VOID, timeSec * 12.0, VOID, VOID, VOID, VOID, root);
        var env = shader.buildModel$default_5tt3gh_k$(0.0, 0.34, 0.0, VOID, VOID, VOID, 0.22, 0.26, 0.22, bRoot);
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), env, 1.0, 0.54, 0.42, VOID, VOID, 0.22, VOID, 0.35);
        var stripe = shader.buildModel$default_5tt3gh_k$(0.0, 0.34, 0.0, VOID, VOID, VOID, 0.12, 0.265, 0.228, bRoot);
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), stripe, 1.0, 0.83, 0.37);
        var stripe2 = shader.buildModel$default_5tt3gh_k$(0.0, 0.34, 0.0, VOID, VOID, VOID, 0.228, 0.265, 0.12, bRoot);
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), stripe2, 1.0, 0.83, 0.37);
        var _iterator__ex2g4s_1 = listOf_0([-0.06, 0.06]).iterator_jk1svi_k$();
        while (_iterator__ex2g4s_1.hasNext_bitz1p_k$()) {
          var rx = _iterator__ex2g4s_1.next_20eer_k$();
          var _iterator__ex2g4s_2 = listOf_0([-0.06, 0.06]).iterator_jk1svi_k$();
          while (_iterator__ex2g4s_2.hasNext_bitz1p_k$()) {
            var rz = _iterator__ex2g4s_2.next_20eer_k$();
            var rope = shader.buildModel$default_5tt3gh_k$(rx * 0.8, 0.06, rz * 0.8, VOID, VOID, VOID, 0.01, 0.14, 0.01, bRoot);
            shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), rope, 0.54, 0.35, 0.2);
          }
        }

        var basket = shader.buildModel$default_5tt3gh_k$(0.0, 0.0, 0.0, VOID, VOID, VOID, 0.13, 0.095, 0.13, bRoot);
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), basket, 0.73, 0.5, 0.25);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
  };
  protoOf(Solace3DParts).drawPondAndDucks_7hu4nh_k$ = function (shader, x, y, z, timeSec, showDucks, visitorAtRightShore, visitorAtLeftShore) {
    var root = shader.buildModel$default_5tt3gh_k$(x, y, z);
    var pond = shader.buildModel$default_5tt3gh_k$(0.0, 0.008, 0.0, VOID, VOID, VOID, 0.42, 1.0, 0.28, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_disc_wokqu6_k$(), pond, 0.46, 0.82, 0.95, VOID, VOID, 0.78, 72.0);
    var inductionVariable = 0;
    if (inductionVariable < 12)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = i * 2.0 * 3.141592653589793 / 12.0;
        // Inline function 'kotlin.math.cos' call
        var px = Math.cos(a) * 0.42;
        // Inline function 'kotlin.math.sin' call
        var pz = Math.sin(a) * 0.28;
        var pM = shader.buildModel$default_5tt3gh_k$(px, 0.017, pz, VOID, VOID, VOID, 0.042, 0.022, 0.036, root);
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), pM, 0.74, 0.75, 0.72);
      }
       while (inductionVariable < 12);
    var lilySpots = listOf_0([to(new Triple(-0.2, 0.013, -0.09), 0.055), to(new Triple(0.18, 0.013, 0.11), 0.044)]);
    var _iterator__ex2g4s = lilySpots.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.next_20eer_k$();
      var pos = _destruct__k2r9zo.component1_7eebsc_k$();
      var rad = _destruct__k2r9zo.component2_7eebsb_k$();
      var lm = shader.buildModel$default_5tt3gh_k$(pos.first_1, pos.second_1, pos.third_1, VOID, VOID, VOID, rad, 1.0, rad, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_disc_wokqu6_k$(), lm, 0.36, 0.72, 0.38);
    }
    var lotusM = shader.buildModel$default_5tt3gh_k$(-0.2, 0.024, -0.09, VOID, VOID, VOID, 0.022, 0.018, 0.022, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), lotusM, 1.0, 0.72, 0.84);
    if (visitorAtRightShore) {
      drawPondAndDucks$drawSplashAt(timeSec, shader, root, 0.28, -0.02, 0.1);
    }
    if (visitorAtLeftShore) {
      drawPondAndDucks$drawSplashAt(timeSec, shader, root, -0.27, 0.02, 0.4);
    }
    if (showDucks) {
      var inductionVariable_0 = 0;
      if (inductionVariable_0 < 2)
        do {
          var d = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var phase = timeSec * 0.85 + d * 2.9;
          // Inline function 'kotlin.math.sin' call
          var dx = Math.sin(phase) * 0.17;
          // Inline function 'kotlin.math.cos' call
          var x_0 = phase * 0.8;
          var dz = Math.cos(x_0) * 0.09;
          if (d === 0 && visitorAtRightShore) {
            // Inline function 'kotlin.math.sin' call
            var x_1 = timeSec * 2.0;
            dx = 0.14 + Math.sin(x_1) * 0.03;
            var tmp = -0.02;
            // Inline function 'kotlin.math.cos' call
            var x_2 = timeSec * 2.0;
            dz = tmp + Math.cos(x_2) * 0.03;
          } else if (d === 1 && visitorAtLeftShore) {
            var tmp_0 = -0.14;
            // Inline function 'kotlin.math.sin' call
            var x_3 = timeSec * 2.0;
            dx = tmp_0 + Math.sin(x_3) * 0.03;
            // Inline function 'kotlin.math.cos' call
            var x_4 = timeSec * 2.0;
            dz = 0.02 + Math.cos(x_4) * 0.03;
          }
          var tmp_1;
          if (d === 0 && visitorAtRightShore) {
            tmp_1 = 0.0;
          } else if (d === 1 && visitorAtLeftShore) {
            tmp_1 = 180.0;
          } else {
            // Inline function 'kotlin.math.cos' call
            var tmp_2 = Math.cos(phase);
            // Inline function 'kotlin.math.sin' call
            var x_5 = phase * 0.8;
            var tmp$ret$9 = Math.sin(x_5);
            tmp_1 = deg(atan2Duck(this, tmp_2, -tmp$ret$9));
          }
          var facing = tmp_1;
          var wakeP = (timeSec * 0.7 + d * 0.5) % 1.0;
          var wakeR = 0.035 + wakeP * 0.06;
          var wakeM = shader.buildModel$default_5tt3gh_k$(dx, 0.015, dz, VOID, VOID, VOID, wakeR, 0.2, wakeR, root);
          shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_ring_wotojd_k$(), wakeM, 0.88, 0.96, 1.0, (1.0 - wakeP) * 0.5, VOID, VOID, VOID, VOID, VOID, false);
          var s = d === 0 ? 0.56 : 0.44;
          // Inline function 'kotlin.math.sin' call
          var x_6 = timeSec * 3.5 + d;
          var bob = Math.sin(x_6) * 0.005;
          var dRoot = shader.buildModel$default_5tt3gh_k$(dx, 0.025 + bob, dz, VOID, facing, VOID, s, s, s, root);
          var body = shader.buildModel$default_5tt3gh_k$(VOID, VOID, VOID, VOID, VOID, VOID, 0.075, 0.045, 0.052, dRoot);
          shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), body, 1.0, d === 0 ? 1.0 : 0.96, d === 0 ? 1.0 : 0.79);
          var head = shader.buildModel$default_5tt3gh_k$(0.058, 0.05, 0.0, VOID, VOID, VOID, 0.036, 0.036, 0.036, dRoot);
          shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), head, 1.0, d === 0 ? 1.0 : 0.96, d === 0 ? 1.0 : 0.79);
          var beak = shader.buildModel$default_5tt3gh_k$(0.088, 0.048, 0.0, VOID, VOID, -90.0, 0.015, 0.035, 0.015, dRoot);
          shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_cone_wok86k_k$(), beak, 1.0, 0.7, 0.28);
        }
         while (inductionVariable_0 < 2);
    }
  };
  protoOf(Solace3DParts).drawSheep3D_1wiasv_k$ = function (shader, x, y, z, scale, ryDeg, timeSec, isWalking, sipPitchDeg) {
    this.drawShadowDisc$default_93p8v_k$(shader, x, y + 0.006, z, 0.115 * scale);
    var tmp;
    if (isWalking) {
      // Inline function 'kotlin.math.sin' call
      var x_0 = timeSec * 8.5 + x * 2.0;
      // Inline function 'kotlin.math.abs' call
      var x_1 = Math.sin(x_0);
      tmp = Math.abs(x_1) * 0.018;
    } else {
      // Inline function 'kotlin.math.sin' call
      var x_2 = timeSec * 2.2 + x * 3.0;
      tmp = Math.sin(x_2) * 0.005;
    }
    var walkBob = tmp;
    var tmp_0;
    if (sipPitchDeg > 0.0) {
      // Inline function 'kotlin.math.sin' call
      var x_3 = rad(sipPitchDeg);
      tmp_0 = 0.035 * Math.sin(x_3) * scale;
    } else {
      tmp_0 = 0.0;
    }
    var sipLift = tmp_0;
    var root = shader.buildModel$default_5tt3gh_k$(x, y + walkBob + sipLift, z, sipPitchDeg, ryDeg, VOID, scale, scale, scale);
    var puffs = listOf_0([to(new Triple(0.0, 0.095, -0.045), 0.068), to(new Triple(0.02, 0.105, 0.025), 0.072), to(new Triple(-0.02, 0.088, 0.055), 0.06), to(new Triple(-0.015, 0.125, -0.01), 0.062)]);
    var _iterator__ex2g4s = puffs.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.next_20eer_k$();
      var pos = _destruct__k2r9zo.component1_7eebsc_k$();
      var r = _destruct__k2r9zo.component2_7eebsb_k$();
      var m = shader.buildModel$default_5tt3gh_k$(pos.first_1, pos.second_1, pos.third_1, VOID, VOID, VOID, r, r, r, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), m, 0.99, 0.98, 0.95);
    }
    var head = shader.buildModel$default_5tt3gh_k$(0.0, 0.115, 0.095, VOID, VOID, VOID, 0.042, 0.042, 0.048, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), head, 0.29, 0.26, 0.22);
    var _iterator__ex2g4s_0 = listOf_0([-1.0, 1.0]).iterator_jk1svi_k$();
    while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
      var s = _iterator__ex2g4s_0.next_20eer_k$();
      var ear = shader.buildModel$default_5tt3gh_k$(s * 0.044, 0.12, 0.088, VOID, VOID, -s * 35.0, 0.022, 0.012, 0.014, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), ear, 0.29, 0.26, 0.22);
    }
    var tmp_1;
    if (isWalking) {
      // Inline function 'kotlin.math.sin' call
      var x_4 = timeSec * 8.5;
      tmp_1 = Math.sin(x_4) * 24.0;
    } else {
      tmp_1 = 0.0;
    }
    var swing = tmp_1;
    var iterator = listOf_0([-0.032, 0.032]).iterator_jk1svi_k$();
    var index = 0;
    while (iterator.hasNext_bitz1p_k$()) {
      var lxIdx = index;
      index = index + 1 | 0;
      var lx = iterator.next_20eer_k$();
      var iterator_0 = listOf_0([-0.05, 0.05]).iterator_jk1svi_k$();
      var index_0 = 0;
      while (iterator_0.hasNext_bitz1p_k$()) {
        var lzIdx = index_0;
        index_0 = index_0 + 1 | 0;
        var lz = iterator_0.next_20eer_k$();
        var legRot = ((lxIdx + lzIdx | 0) % 2 | 0) === 0 ? swing : -swing;
        var leg = shader.buildModel$default_5tt3gh_k$(lx, 0.03, lz, legRot, VOID, VOID, 0.018, 0.058, 0.018, root);
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), leg, 0.29, 0.26, 0.22);
      }
    }
  };
  protoOf(Solace3DParts).drawWildflower3D_eyco60_k$ = function (shader, x, y, z, r, g, b, swayDeg) {
    var root = shader.buildModel$default_5tt3gh_k$(x, y, z, VOID, VOID, swayDeg);
    var stem = shader.buildModel$default_5tt3gh_k$(VOID, VOID, VOID, VOID, VOID, VOID, 0.009, 0.09, 0.009, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_cylinder_xg5x27_k$(), stem, 0.24, 0.52, 0.28);
    var petal = shader.buildModel$default_5tt3gh_k$(0.0, 0.095, 0.0, VOID, VOID, VOID, 0.038, 0.018, 0.038, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), petal, r, g, b);
    var center = shader.buildModel$default_5tt3gh_k$(0.0, 0.106, 0.0, VOID, VOID, VOID, 0.016, 0.014, 0.016, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), center, 1.0, 0.76, 0.28);
  };
  protoOf(Solace3DParts).drawButterfly3D_9xff31_k$ = function (shader, timeSec, isPaused) {
    var t = isPaused ? 0.4 : timeSec * 0.55;
    // Inline function 'kotlin.math.sin' call
    var x = t * 1.1;
    var x_0 = Math.sin(x) * 0.85;
    // Inline function 'kotlin.math.sin' call
    var x_1 = t * 2.6;
    var y = 0.42 + Math.sin(x_1) * 0.14;
    // Inline function 'kotlin.math.cos' call
    var x_2 = t * 1.4;
    var z = 0.52 + Math.cos(x_2) * 0.35;
    var tmp;
    if (isPaused) {
      tmp = 24.0;
    } else {
      // Inline function 'kotlin.math.sin' call
      var x_3 = timeSec * 15.0;
      tmp = Math.sin(x_3) * 52.0;
    }
    var flap = tmp;
    var root = shader.buildModel$default_5tt3gh_k$(x_0, y, z, VOID, t * 45.0 % 360.0);
    var wL = shader.buildModel$default_5tt3gh_k$(-0.03, 0.0, 0.0, VOID, VOID, flap, 0.045, 0.006, 0.058, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), wL, 1.0, 0.6, 0.76);
    var wR = shader.buildModel$default_5tt3gh_k$(0.03, 0.0, 0.0, VOID, VOID, -flap, 0.045, 0.006, 0.058, root);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), wR, 1.0, 0.72, 0.42);
  };
  var Solace3DParts_instance;
  function Solace3DParts_getInstance() {
    if (Solace3DParts_instance == null)
      new Solace3DParts();
    return Solace3DParts_instance;
  }
  function CANOPY_ATTACHMENT_POINTS$factory() {
    return getPropertyCallableRef('CANOPY_ATTACHMENT_POINTS', 1, KProperty1, function (receiver) {
      return receiver.get_CANOPY_ATTACHMENT_POINTS_8ery33_k$();
    }, null);
  }
  function Meadow3DState(progress, isRunning, isPaused, sessionCount, streak, companion, ownedDecorIds, recentAppleColors, cheerTriggerTimeMs) {
    progress = progress === VOID ? 0.3 : progress;
    isRunning = isRunning === VOID ? false : isRunning;
    isPaused = isPaused === VOID ? false : isPaused;
    sessionCount = sessionCount === VOID ? 0 : sessionCount;
    streak = streak === VOID ? 0 : streak;
    companion = companion === VOID ? CompanionType_BUNNY_getInstance() : companion;
    ownedDecorIds = ownedDecorIds === VOID ? emptyList() : ownedDecorIds;
    recentAppleColors = recentAppleColors === VOID ? emptyList() : recentAppleColors;
    cheerTriggerTimeMs = cheerTriggerTimeMs === VOID ? new Long(0, 0) : cheerTriggerTimeMs;
    this.progress_1 = progress;
    this.isRunning_1 = isRunning;
    this.isPaused_1 = isPaused;
    this.sessionCount_1 = sessionCount;
    this.streak_1 = streak;
    this.companion_1 = companion;
    this.ownedDecorIds_1 = ownedDecorIds;
    this.recentAppleColors_1 = recentAppleColors;
    this.cheerTriggerTimeMs_1 = cheerTriggerTimeMs;
  }
  protoOf(Meadow3DState).toString = function () {
    return 'Meadow3DState(progress=' + this.progress_1 + ', isRunning=' + this.isRunning_1 + ', isPaused=' + this.isPaused_1 + ', sessionCount=' + this.sessionCount_1 + ', streak=' + this.streak_1 + ', companion=' + this.companion_1.toString() + ', ownedDecorIds=' + toString_1(this.ownedDecorIds_1) + ', recentAppleColors=' + toString_1(this.recentAppleColors_1) + ', cheerTriggerTimeMs=' + this.cheerTriggerTimeMs_1.toString() + ')';
  };
  protoOf(Meadow3DState).hashCode = function () {
    var result = getNumberHashCode(this.progress_1);
    result = imul(result, 31) + getBooleanHashCode(this.isRunning_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.isPaused_1) | 0;
    result = imul(result, 31) + this.sessionCount_1 | 0;
    result = imul(result, 31) + this.streak_1 | 0;
    result = imul(result, 31) + this.companion_1.hashCode() | 0;
    result = imul(result, 31) + hashCode(this.ownedDecorIds_1) | 0;
    result = imul(result, 31) + hashCode(this.recentAppleColors_1) | 0;
    result = imul(result, 31) + this.cheerTriggerTimeMs_1.hashCode() | 0;
    return result;
  };
  protoOf(Meadow3DState).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Meadow3DState))
      return false;
    var tmp0_other_with_cast = other instanceof Meadow3DState ? other : THROW_CCE();
    if (!equals(this.progress_1, tmp0_other_with_cast.progress_1))
      return false;
    if (!(this.isRunning_1 === tmp0_other_with_cast.isRunning_1))
      return false;
    if (!(this.isPaused_1 === tmp0_other_with_cast.isPaused_1))
      return false;
    if (!(this.sessionCount_1 === tmp0_other_with_cast.sessionCount_1))
      return false;
    if (!(this.streak_1 === tmp0_other_with_cast.streak_1))
      return false;
    if (!this.companion_1.equals(tmp0_other_with_cast.companion_1))
      return false;
    if (!equals(this.ownedDecorIds_1, tmp0_other_with_cast.ownedDecorIds_1))
      return false;
    if (!equals(this.recentAppleColors_1, tmp0_other_with_cast.recentAppleColors_1))
      return false;
    if (!this.cheerTriggerTimeMs_1.equals(tmp0_other_with_cast.cheerTriggerTimeMs_1))
      return false;
    return true;
  };
  function surfaceHeightAt($this, x, z) {
    var turfR = 1.55 * 1.01;
    var ratioSq = coerceIn((x * x + z * z) / (turfR * turfR), 0.0, 0.96);
    var tmp = -0.02;
    // Inline function 'kotlin.math.sqrt' call
    var x_0 = 1.0 - ratioSq;
    var tmp$ret$0 = Math.sqrt(x_0);
    return coerceAtLeast(tmp + 0.16 * tmp$ret$0, 0.02);
  }
  function WalkWaypoint(x, z, moveSec, pauseSec, isPondVisit) {
    isPondVisit = isPondVisit === VOID ? false : isPondVisit;
    this.x_1 = x;
    this.z_1 = z;
    this.moveSec_1 = moveSec;
    this.pauseSec_1 = pauseSec;
    this.isPondVisit_1 = isPondVisit;
  }
  protoOf(WalkWaypoint).toString = function () {
    return 'WalkWaypoint(x=' + this.x_1 + ', z=' + this.z_1 + ', moveSec=' + this.moveSec_1 + ', pauseSec=' + this.pauseSec_1 + ', isPondVisit=' + this.isPondVisit_1 + ')';
  };
  protoOf(WalkWaypoint).hashCode = function () {
    var result = getNumberHashCode(this.x_1);
    result = imul(result, 31) + getNumberHashCode(this.z_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.moveSec_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.pauseSec_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.isPondVisit_1) | 0;
    return result;
  };
  protoOf(WalkWaypoint).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof WalkWaypoint))
      return false;
    var tmp0_other_with_cast = other instanceof WalkWaypoint ? other : THROW_CCE();
    if (!equals(this.x_1, tmp0_other_with_cast.x_1))
      return false;
    if (!equals(this.z_1, tmp0_other_with_cast.z_1))
      return false;
    if (!equals(this.moveSec_1, tmp0_other_with_cast.moveSec_1))
      return false;
    if (!equals(this.pauseSec_1, tmp0_other_with_cast.pauseSec_1))
      return false;
    if (!(this.isPondVisit_1 === tmp0_other_with_cast.isPondVisit_1))
      return false;
    return true;
  };
  function WalkPose(x, z, yawDeg, isMoving, isPondVisit) {
    this.x_1 = x;
    this.z_1 = z;
    this.yawDeg_1 = yawDeg;
    this.isMoving_1 = isMoving;
    this.isPondVisit_1 = isPondVisit;
  }
  protoOf(WalkPose).toString = function () {
    return 'WalkPose(x=' + this.x_1 + ', z=' + this.z_1 + ', yawDeg=' + this.yawDeg_1 + ', isMoving=' + this.isMoving_1 + ', isPondVisit=' + this.isPondVisit_1 + ')';
  };
  protoOf(WalkPose).hashCode = function () {
    var result = getNumberHashCode(this.x_1);
    result = imul(result, 31) + getNumberHashCode(this.z_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.yawDeg_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.isMoving_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.isPondVisit_1) | 0;
    return result;
  };
  protoOf(WalkPose).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof WalkPose))
      return false;
    var tmp0_other_with_cast = other instanceof WalkPose ? other : THROW_CCE();
    if (!equals(this.x_1, tmp0_other_with_cast.x_1))
      return false;
    if (!equals(this.z_1, tmp0_other_with_cast.z_1))
      return false;
    if (!equals(this.yawDeg_1, tmp0_other_with_cast.yawDeg_1))
      return false;
    if (!(this.isMoving_1 === tmp0_other_with_cast.isMoving_1))
      return false;
    if (!(this.isPondVisit_1 === tmp0_other_with_cast.isPondVisit_1))
      return false;
    return true;
  };
  function evaluateWalkLoop($this, waypoints, timeSec, isPaused, pondCenterX, pondCenterZ) {
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var _iterator__ex2g4s = waypoints.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      var tmp = sum;
      // Inline function 'com.example.threed.Meadow3DSceneRenderer.evaluateWalkLoop.<anonymous>' call
      sum = tmp + (element.moveSec_1 + element.pauseSec_1);
    }
    var tmp$ret$1 = sum;
    var totalCycle = coerceAtLeast(tmp$ret$1, 1.0);
    var t = (timeSec % totalCycle + totalCycle) % totalCycle;
    var inductionVariable = 0;
    var last = waypoints.get_size_woubt6_k$() - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var cur = waypoints.get_c1px32_k$(i);
        var next = waypoints.get_c1px32_k$((i + 1 | 0) % waypoints.get_size_woubt6_k$() | 0);
        if (t < cur.moveSec_1) {
          var u = coerceIn(t / cur.moveSec_1, 0.0, 1.0);
          var smooth = u * u * (3.0 - 2.0 * u);
          var px = cur.x_1 + (next.x_1 - cur.x_1) * smooth;
          var pz = cur.z_1 + (next.z_1 - cur.z_1) * smooth;
          var tmp2 = next.x_1 - cur.x_1;
          // Inline function 'kotlin.math.atan2' call
          var x = next.z_1 - cur.z_1;
          var tmp$ret$2 = Math.atan2(tmp2, x);
          var yaw = deg(tmp$ret$2);
          return new WalkPose(px, pz, yaw, !isPaused, false);
        }
        t = t - cur.moveSec_1;
        if (t < cur.pauseSec_1) {
          var tmp_0;
          if (next.isPondVisit_1) {
            var tmp4 = pondCenterX - next.x_1;
            // Inline function 'kotlin.math.atan2' call
            var x_0 = pondCenterZ - next.z_1;
            var tmp$ret$3 = Math.atan2(tmp4, x_0);
            tmp_0 = deg(tmp$ret$3);
          } else {
            var after = waypoints.get_c1px32_k$((i + 2 | 0) % waypoints.get_size_woubt6_k$() | 0);
            var tmp6 = after.x_1 - next.x_1;
            // Inline function 'kotlin.math.atan2' call
            var x_1 = after.z_1 - next.z_1;
            var tmp$ret$4 = Math.atan2(tmp6, x_1);
            tmp_0 = deg(tmp$ret$4);
          }
          var yaw_0 = tmp_0;
          return new WalkPose(next.x_1, next.z_1, yaw_0, false, !isPaused && next.isPondVisit_1);
        }
        t = t - cur.pauseSec_1;
      }
       while (inductionVariable <= last);
    var first_0 = first(waypoints);
    return new WalkPose(first_0.x_1, first_0.z_1, 0.0, false, false);
  }
  function Companion_10() {
    Companion_instance_10 = this;
    this.COMPANION_LOOP_1 = listOf_0([new WalkWaypoint(0.52, 0.44, 2.6, 3.2), new WalkWaypoint(0.35, 0.76, 2.2, 1.4, true), new WalkWaypoint(-0.04, 0.44, 2.4, 1.6), new WalkWaypoint(-0.44, 0.32, 2.5, 1.2), new WalkWaypoint(0.06, 0.22, 2.4, 1.6), new WalkWaypoint(0.56, 0.16, 2.2, 1.5)]);
    this.SHEEP1_LOOP_1 = listOf_0([new WalkWaypoint(-0.78, 0.28, 2.8, 3.2), new WalkWaypoint(-0.66, 0.74, 2.5, 1.8, true), new WalkWaypoint(-0.72, 0.44, 2.6, 2.0)]);
    this.SHEEP2_LOOP_1 = listOf_0([new WalkWaypoint(-0.82, 0.92, 2.6, 3.0), new WalkWaypoint(-0.44, 1.14, 2.8, 1.8, true), new WalkWaypoint(-0.66, 1.02, 2.4, 2.2)]);
  }
  var Companion_instance_10;
  function Companion_getInstance_10() {
    if (Companion_instance_10 == null)
      new Companion_10();
    return Companion_instance_10;
  }
  function drawCloud3D($this, shader, x, y, z, scale, isNight) {
    var root = shader.buildModel$default_5tt3gh_k$(x, y, z, VOID, VOID, VOID, scale, scale, scale);
    var r = isNight ? 0.72 : 1.0;
    var g = isNight ? 0.77 : 1.0;
    var b = isNight ? 0.92 : 1.0;
    var puffs = listOf_0([to(new Triple(0.0, 0.04, 0.0), 0.18), to(new Triple(-0.16, 0.0, 0.02), 0.13), to(new Triple(0.16, 0.0, -0.02), 0.14), to(new Triple(0.06, 0.1, 0.03), 0.12)]);
    var _iterator__ex2g4s = puffs.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.next_20eer_k$();
      var pos = _destruct__k2r9zo.component1_7eebsc_k$();
      var rad = _destruct__k2r9zo.component2_7eebsb_k$();
      var m = shader.buildModel$default_5tt3gh_k$(pos.first_1, pos.second_1, pos.third_1, VOID, VOID, VOID, rad * 1.25, rad * 0.82, rad, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), m, r, g, b, 0.92, VOID, 0.02);
    }
  }
  function drawMiniVillage3D($this, shader, isNight) {
    var houses = listOf_0([to(new Triple(-0.56, 0.21, -0.82), new Triple(0.88, 0.47, 0.35)), to(new Triple(-0.34, 0.22, -0.92), new Triple(0.85, 0.66, 0.35)), to(new Triple(-0.12, 0.2, -0.96), new Triple(0.42, 0.65, 0.85)), to(new Triple(0.32, 0.18, -0.9), new Triple(0.88, 0.47, 0.35))]);
    var _iterator__ex2g4s = houses.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.next_20eer_k$();
      var pos = _destruct__k2r9zo.component1_7eebsc_k$();
      var roofCol = _destruct__k2r9zo.component2_7eebsb_k$();
      var root = shader.buildModel$default_5tt3gh_k$(pos.first_1, pos.second_1, pos.third_1, VOID, 10.0);
      var wall = shader.buildModel$default_5tt3gh_k$(0.0, 0.06, 0.0, VOID, VOID, VOID, 0.14, 0.12, 0.12, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), wall, 1.0, 0.96, 0.84);
      var roof = shader.buildModel$default_5tt3gh_k$(0.0, 0.12, 0.0, VOID, VOID, VOID, 0.16, 0.09, 0.14, root);
      shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_gableRoof_92gjkc_k$(), roof, roofCol.first_1, roofCol.second_1, roofCol.third_1);
      if (isNight) {
        var win = shader.buildModel$default_5tt3gh_k$(0.0, 0.06, 0.062, VOID, VOID, VOID, 0.045, 0.045, 0.01, root);
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_box_18j8ny_k$(), win, 1.0, 0.88, 0.44, VOID, 0.95);
      }
    }
  }
  function rememberMeadowApples($this, sessionCount, recentColors) {
    // Inline function 'kotlin.comparisons.maxOf' call
    // Inline function 'kotlin.math.min' call
    var b = Math.max(3, sessionCount);
    var count = Math.min(10, b);
    var spots = Solace3DParts_getInstance().get_CANOPY_ATTACHMENT_POINTS_8ery33_k$();
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var list = ArrayList_init_$Create$_0(count);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < count)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.MutableList.<anonymous>' call
        // Inline function 'com.example.threed.Meadow3DSceneRenderer.rememberMeadowApples.<anonymous>' call
        var sp = spots.get_c1px32_k$(index);
        var tmp0_elvis_lhs = getOrNull_0(recentColors, index);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          switch (index % 3 | 0) {
            case 0:
              tmp = MoodOption_GOOD_getInstance().appleColor_1;
              break;
            case 1:
              tmp = MoodOption_OKAY_getInstance().appleColor_1;
              break;
            default:
              tmp = MoodOption_ON_FIRE_getInstance().appleColor_1;
              break;
          }
        } else {
          tmp = tmp0_elvis_lhs;
        }
        var col = tmp;
        var tmp$ret$2 = new Apple3DPlacement('m_' + index, sp.first_1, sp.second_1, sp.third_1, col.red_1, col.green_1, col.blue_1, index >= sessionCount, 0.88);
        list.add_utx5q5_k$(tmp$ret$2);
      }
       while (inductionVariable < count);
    return list;
  }
  function Meadow3DSceneRenderer() {
    Companion_getInstance_10();
    this.state_1 = new Meadow3DState();
    this.proj_1 = Mat4_instance.create_md4cuc_k$();
    this.view_1 = Mat4_instance.create_md4cuc_k$();
  }
  protoOf(Meadow3DSceneRenderer).render_3r9wms_k$ = function (shader, width, height, timeSec, yawDeg, pitchDeg, zoom) {
    var s = this.state_1;
    var hour = Companion_instance_14.getInstance_rhh4hh_k$().get_c1px32_k$(11);
    var isNight = hour >= 19 || hour < 6;
    var effTime = s.isPaused_1 ? 0.5 : timeSec;
    var prog = s.isRunning_1 ? coerceIn(s.progress_1, 0.0, 1.0) : 0.3;
    var tmp;
    if (!isNight && s.isRunning_1) {
      // Inline function 'kotlin.math.pow' call
      tmp = Math.pow(prog, 2.0);
    } else {
      tmp = 0.0;
    }
    var warmFactor = tmp;
    var clearR = isNight ? 0.14 : coerceAtMost(0.58 + warmFactor * 0.25, 1.0);
    var clearG = isNight ? 0.2 : coerceIn(0.83 - warmFactor * 0.16, 0.0, 1.0);
    var clearB = isNight ? 0.44 : coerceIn(0.96 - warmFactor * 0.3, 0.0, 1.0);
    var sunAngle = prog * 3.141592653589793;
    var sunX = -1.9 + 3.8 * prog;
    // Inline function 'kotlin.math.sin' call
    var sunY = 0.75 + Math.sin(sunAngle) * 1.45;
    var sunZ = -2.2;
    shader.beginFrame_cfci30_k$(clearR, clearG, clearB, sunX + 0.6, sunY + 2.2, 2.6, isNight ? 0.58 : 0.96, isNight ? 0.64 : 0.97, isNight ? 0.88 : 1.0, isNight ? 0.28 : 0.56, isNight ? 0.35 : 0.66, isNight ? 0.45 : 0.5);
    var aspect = width / coerceAtLeast(height, 1.0);
    Mat4_instance.perspective_1r2ivg_k$(this.proj_1, 38.0, aspect, 0.2, 35.0);
    var eye = Mat4_instance.orbitEye_jkodl3_k$(yawDeg, pitchDeg, coerceIn(4.65 / zoom, 2.6, 7.2), 0.0, 0.42, 0.0);
    Mat4_instance.lookAt$default_bcm2f1_k$(this.view_1, eye[0], eye[1], eye[2], 0.0, 0.42, 0.0);
    Mat4_instance.multiply_elucws_k$(shader.viewProjMatrix_1, this.proj_1, this.view_1);
    var sunM = shader.buildModel$default_5tt3gh_k$(sunX, sunY, sunZ, VOID, VOID, VOID, 0.24, 0.24, 0.24);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), sunM, isNight ? 0.94 : 1.0, isNight ? 0.96 : 0.86, isNight ? 1.0 : 0.42, VOID, 0.95);
    var haloM = shader.buildModel$default_5tt3gh_k$(sunX, sunY, sunZ, VOID, VOID, VOID, 0.35, 0.35, 0.35);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), haloM, isNight ? 0.78 : 1.0, isNight ? 0.84 : 0.9, isNight ? 1.0 : 0.52, 0.28, 0.9, VOID, VOID, VOID, VOID, false);
    if (isNight) {
      var inductionVariable = 0;
      if (inductionVariable < 14)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var sx = -2.4 + (imul(i, 73) % 48 | 0) * 0.1;
          var sy = 1.0 + (imul(i, 29) % 15 | 0) * 0.1;
          var sz = -2.6 - (i % 3 | 0) * 0.3;
          // Inline function 'kotlin.math.sin' call
          var x = timeSec * 2.3 + i;
          var pulse = 0.55 + 0.45 * Math.sin(x);
          var stM = shader.buildModel$default_5tt3gh_k$(sx, sy, sz, VOID, VOID, VOID, 0.032, 0.032, 0.032);
          shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), stM, 1.0, 0.98, 0.88, pulse, 1.0);
        }
         while (inductionVariable < 14);
    }
    if (s.streak_1 >= 3 && !isNight) {
      var rainbowColors = listOf_0([new Triple(1.0, 0.48, 0.48), new Triple(1.0, 0.7, 0.36), new Triple(1.0, 0.89, 0.42), new Triple(0.56, 0.86, 0.48), new Triple(0.42, 0.78, 0.94), new Triple(0.55, 0.54, 0.95)]);
      // Inline function 'kotlin.collections.forEachIndexed' call
      var index = 0;
      var _iterator__ex2g4s = rainbowColors.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var item = _iterator__ex2g4s.next_20eer_k$();
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        // Inline function 'com.example.threed.Meadow3DSceneRenderer.render.<anonymous>' call
        var rad = 1.85 - checkIndexOverflow(_unary__edvuaz) * 0.068;
        var rbM = shader.buildModel$default_5tt3gh_k$(0.0, 0.1, -1.15, VOID, VOID, VOID, rad, rad, 1.2);
        shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_rainbowArc_lpfxyz_k$(), rbM, item.first_1, item.second_1, item.third_1, 0.62, 0.35, VOID, VOID, VOID, VOID, false);
      }
    }
    var cloudOffsets = listOf_0([to(new Triple(-2.1 + effTime * 0.14 % 4.4, 1.65, -1.6), 1.0), to(new Triple(-2.3 + (effTime * 0.1 + 1.9) % 4.6, 1.9, -2.0), 0.85), to(new Triple(-2.0 + (effTime * 0.08 + 3.1) % 4.2, 1.45, -1.35), 0.72)]);
    var _iterator__ex2g4s_0 = cloudOffsets.iterator_jk1svi_k$();
    while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
      var _destruct__k2r9zo = _iterator__ex2g4s_0.next_20eer_k$();
      var pos = _destruct__k2r9zo.component1_7eebsc_k$();
      var sc = _destruct__k2r9zo.component2_7eebsb_k$();
      drawCloud3D(this, shader, pos.first_1, pos.second_1, pos.third_1, sc, isNight);
    }
    if (s.ownedDecorIds_1.contains_aljjnj_k$(DecorItem_BALLOON_getInstance().id_1)) {
      Solace3DParts_getInstance().drawDecorItem3D_7ctlcj_k$(shader, DecorItem_BALLOON_getInstance(), -1.18, 1.15, -0.7, 0.85, isNight, effTime);
    }
    Solace3DParts_getInstance().drawFloatingIsland_sq1flq_k$(shader, 1.55, 0.16, effTime, isNight);
    Solace3DParts_getInstance().drawGardenPathAndFence_m95k53_k$(shader, isNight);
    if (s.sessionCount_1 >= 25) {
      drawMiniVillage3D(this, shader, isNight);
    }
    Solace3DParts_getInstance().drawCozyHouse_j1xggp_k$(shader, -0.66, 0.14, -0.18, 0.82, 18.0, isNight, s.sessionCount_1 >= 3, effTime);
    // Inline function 'kotlin.math.min' call
    var a = s.sessionCount_1;
    var treeScale = 0.68 + Math.min(a, 20) / 50.0;
    var tmp_0;
    if (s.isPaused_1) {
      tmp_0 = 0.0;
    } else {
      // Inline function 'kotlin.math.sin' call
      var x_0 = effTime * 1.3;
      tmp_0 = Math.sin(x_0) * 2.2;
    }
    var sway = tmp_0;
    var meadowApples = rememberMeadowApples(this, s.sessionCount_1, s.recentAppleColors_1);
    Solace3DParts_getInstance().drawAppleTree3D_tivyka_k$(shader, 0.72, 0.13, -0.22, treeScale, sway, effTime, meadowApples, null, null, false, width, height, null);
    // Inline function 'kotlin.Long.div' call
    var elapsedCheerSec = numberToLong(Date.now()).minus_eam86m_k$(s.cheerTriggerTimeMs_1).toFloat_jhbgwv_k$() / 1000.0;
    var tmp_1;
    if (s.cheerTriggerTimeMs_1.compareTo_kvbqny_k$(new Long(0, 0)) > 0 && (0.0 <= elapsedCheerSec ? elapsedCheerSec <= 1.15 : false)) {
      tmp_1 = 1.0 - elapsedCheerSec / 1.15;
    } else {
      tmp_1 = 0.0;
    }
    var cheerAmt = tmp_1;
    var companionPose = evaluateWalkLoop(this, Companion_getInstance_10().COMPANION_LOOP_1, s.isPaused_1 ? 0.2 : effTime, s.isPaused_1 || cheerAmt > 0.05, -0.14, 0.8);
    var sheep1Pose = evaluateWalkLoop(this, Companion_getInstance_10().SHEEP1_LOOP_1, s.isPaused_1 ? 0.5 : effTime, s.isPaused_1, -0.14, 0.8);
    var sheep2Pose = evaluateWalkLoop(this, Companion_getInstance_10().SHEEP2_LOOP_1, s.isPaused_1 ? 1.5 : effTime + 7.5, s.isPaused_1, -0.14, 0.8);
    var anyAtRightPond = companionPose.isPondVisit_1;
    var anyAtLeftPond = sheep1Pose.isPondVisit_1 || sheep2Pose.isPondVisit_1;
    Solace3DParts_getInstance().drawPondAndDucks_7hu4nh_k$(shader, -0.14, 0.122, 0.8, effTime, true, anyAtRightPond, anyAtLeftPond);
    var tmp_2 = Solace3DParts_getInstance();
    var tmp_3 = surfaceHeightAt(this, sheep1Pose.x_1, sheep1Pose.z_1);
    var tmp_4;
    if (sheep1Pose.isPondVisit_1) {
      // Inline function 'kotlin.math.sin' call
      var x_1 = effTime * 4.5;
      tmp_4 = 14.0 + Math.sin(x_1) * 5.0;
    } else {
      tmp_4 = 0.0;
    }
    tmp_2.drawSheep3D_1wiasv_k$(shader, sheep1Pose.x_1, tmp_3, sheep1Pose.z_1, 1.12, sheep1Pose.yawDeg_1, effTime, sheep1Pose.isMoving_1, tmp_4);
    var tmp_5 = Solace3DParts_getInstance();
    var tmp_6 = surfaceHeightAt(this, sheep2Pose.x_1, sheep2Pose.z_1);
    var tmp_7 = effTime + 1.4;
    var tmp_8;
    if (sheep2Pose.isPondVisit_1) {
      // Inline function 'kotlin.math.sin' call
      var x_2 = effTime * 4.8;
      tmp_8 = 14.0 + Math.sin(x_2) * 5.0;
    } else {
      tmp_8 = 0.0;
    }
    tmp_5.drawSheep3D_1wiasv_k$(shader, sheep2Pose.x_1, tmp_6, sheep2Pose.z_1, 0.94, sheep2Pose.yawDeg_1, tmp_7, sheep2Pose.isMoving_1, tmp_8);
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = imul(s.sessionCount_1, 2);
    // Inline function 'kotlin.math.min' call
    var b_0 = Math.max(4, b);
    var flowerCount = Math.min(16, b_0);
    var fColors = listOf_0([new Triple(1.0, 0.6, 0.76), new Triple(1.0, 1.0, 1.0), new Triple(1.0, 0.84, 0.36), new Triple(1.0, 0.54, 0.42)]);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < flowerCount)
      $l$loop_0: do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var angle = i_0 * 2.39996 + 0.6;
        var rad_0 = 0.58 + (i_0 % 4 | 0) * 0.21;
        // Inline function 'kotlin.math.cos' call
        var fx = Math.cos(angle) * rad_0;
        // Inline function 'kotlin.math.sin' call
        var fz = Math.sin(angle) * rad_0;
        if (fx < -0.25 && (-0.52 <= fz ? fz <= 0.15 : false))
          continue $l$loop_0;
        var tmp20 = (fx + 0.14) / 0.48;
        // Inline function 'kotlin.math.hypot' call
        var y = (fz - 0.8) / 0.34;
        if (hypot(tmp20, y) < 1.0)
          continue $l$loop_0;
        var fy = surfaceHeightAt(this, fx, fz);
        var tmp_9;
        if (s.isPaused_1) {
          tmp_9 = 0.0;
        } else {
          // Inline function 'kotlin.math.sin' call
          var x_3 = effTime * 2.4 + i_0;
          tmp_9 = Math.sin(x_3) * 8.0;
        }
        var fSway = tmp_9;
        var col = fColors.get_c1px32_k$(i_0 % fColors.get_size_woubt6_k$() | 0);
        Solace3DParts_getInstance().drawWildflower3D_eyco60_k$(shader, fx, fy, fz, col.first_1, col.second_1, col.third_1, fSway);
      }
       while (inductionVariable_0 < flowerCount);
    if (s.ownedDecorIds_1.contains_aljjnj_k$(DecorItem_BLOSSOM_getInstance().id_1)) {
      Solace3DParts_getInstance().drawDecorItem3D_7ctlcj_k$(shader, DecorItem_BLOSSOM_getInstance(), -1.16, 0.13, -0.46, 0.76, isNight, effTime);
    }
    if (s.ownedDecorIds_1.contains_aljjnj_k$(DecorItem_WINDMILL_getInstance().id_1)) {
      Solace3DParts_getInstance().drawDecorItem3D_7ctlcj_k$(shader, DecorItem_WINDMILL_getInstance(), 0.06, 0.19, -0.82, 0.85, isNight, effTime);
    }
    if (s.ownedDecorIds_1.contains_aljjnj_k$(DecorItem_LANTERN_getInstance().id_1)) {
      Solace3DParts_getInstance().drawDecorItem3D_7ctlcj_k$(shader, DecorItem_LANTERN_getInstance(), 0.24, 0.145, 0.26, 0.78, isNight, effTime);
    }
    if (s.ownedDecorIds_1.contains_aljjnj_k$(DecorItem_BENCH_getInstance().id_1)) {
      Solace3DParts_getInstance().drawDecorItem3D_7ctlcj_k$(shader, DecorItem_BENCH_getInstance(), -1.04, surfaceHeightAt(this, -1.04, 0.58), 0.58, 0.78, isNight, effTime);
    }
    if (s.ownedDecorIds_1.contains_aljjnj_k$(DecorItem_SUNFLOWERS_getInstance().id_1)) {
      Solace3DParts_getInstance().drawDecorItem3D_7ctlcj_k$(shader, DecorItem_SUNFLOWERS_getInstance(), 1.08, surfaceHeightAt(this, 1.08, 0.42), 0.42, 0.85, isNight, effTime);
    }
    var tmp_10;
    if (companionPose.isMoving_1) {
      var amp = s.companion_1.equals(CompanionType_BUNNY_getInstance()) ? 0.04 : 0.014;
      // Inline function 'kotlin.math.sin' call
      var x_4 = timeSec * 9.5;
      // Inline function 'kotlin.math.abs' call
      var x_5 = Math.sin(x_4);
      tmp_10 = Math.abs(x_5) * amp;
    } else {
      tmp_10 = 0.0;
    }
    var walkHopY = tmp_10;
    var tmp_11;
    if (companionPose.isMoving_1) {
      // Inline function 'kotlin.math.sin' call
      var x_6 = timeSec * 9.5;
      tmp_11 = Math.sin(x_6) * 5.0;
    } else {
      tmp_11 = 0.0;
    }
    var walkRoll = tmp_11;
    var tmp_12;
    if (companionPose.isPondVisit_1 && cheerAmt < 0.05) {
      // Inline function 'kotlin.math.sin' call
      var x_7 = timeSec * 4.2;
      tmp_12 = 14.0 + Math.sin(x_7) * 5.0;
    } else {
      tmp_12 = 0.0;
    }
    var sipPitch = tmp_12;
    Solace3DParts_getInstance().drawCompanion3D_mv1ni3_k$(shader, s.companion_1, companionPose.x_1, surfaceHeightAt(this, companionPose.x_1, companionPose.z_1), companionPose.z_1, 0.43, companionPose.yawDeg_1, s.isPaused_1, cheerAmt, timeSec, walkHopY, sipPitch, walkRoll);
    Solace3DParts_getInstance().drawButterfly3D_9xff31_k$(shader, timeSec, s.isPaused_1);
    if (isNight && s.streak_1 >= 2) {
      var inductionVariable_1 = 0;
      if (inductionVariable_1 < 9)
        do {
          var i_1 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var tmp_13 = -1.0 + i_1 * 0.25;
          // Inline function 'kotlin.math.sin' call
          var x_8 = timeSec * 1.4 + i_1;
          var fx_0 = tmp_13 + Math.sin(x_8) * 0.14;
          var tmp_14 = 0.34 + (i_1 % 3 | 0) * 0.18;
          // Inline function 'kotlin.math.cos' call
          var x_9 = timeSec * 1.9 + i_1;
          var fy_0 = tmp_14 + Math.cos(x_9) * 0.08;
          var fz_0 = -0.5 + (imul(i_1, 37) % 10 | 0) * 0.12;
          // Inline function 'kotlin.math.sin' call
          var x_10 = timeSec * 2.2 + i_1 * 0.6;
          // Inline function 'kotlin.math.abs' call
          var x_11 = Math.sin(x_10);
          var a_0 = Math.abs(x_11);
          var ffM = shader.buildModel$default_5tt3gh_k$(fx_0, fy_0, fz_0, VOID, VOID, VOID, 0.025, 0.025, 0.025);
          shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), ffM, 1.0, 0.96, 0.62, a_0, 1.0);
        }
         while (inductionVariable_1 < 9);
    }
  };
  function TreeAppleHit(session, screenX, screenY, ndcZ) {
    this.session_1 = session;
    this.screenX_1 = screenX;
    this.screenY_1 = screenY;
    this.ndcZ_1 = ndcZ;
  }
  protoOf(TreeAppleHit).toString = function () {
    return 'TreeAppleHit(session=' + toString_1(this.session_1) + ', screenX=' + this.screenX_1 + ', screenY=' + this.screenY_1 + ', ndcZ=' + this.ndcZ_1 + ')';
  };
  protoOf(TreeAppleHit).hashCode = function () {
    var result = hashCode(this.session_1);
    result = imul(result, 31) + getNumberHashCode(this.screenX_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.screenY_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.ndcZ_1) | 0;
    return result;
  };
  protoOf(TreeAppleHit).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof TreeAppleHit))
      return false;
    var tmp0_other_with_cast = other instanceof TreeAppleHit ? other : THROW_CCE();
    if (!equals(this.session_1, tmp0_other_with_cast.session_1))
      return false;
    if (!equals(this.screenX_1, tmp0_other_with_cast.screenX_1))
      return false;
    if (!equals(this.screenY_1, tmp0_other_with_cast.screenY_1))
      return false;
    if (!equals(this.ndcZ_1, tmp0_other_with_cast.ndcZ_1))
      return false;
    return true;
  };
  function buildOuterCanopyApples($this, list, timeSec) {
    var spots = Solace3DParts_getInstance().get_CANOPY_ATTACHMENT_POINTS_8ery33_k$();
    // Inline function 'kotlin.collections.mapIndexed' call
    // Inline function 'kotlin.collections.mapIndexedTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(list, 10));
    var index = 0;
    var _iterator__ex2g4s = list.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var item = _iterator__ex2g4s.next_20eer_k$();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      // Inline function 'com.example.threed.AppleTree3DSceneRenderer.buildOuterCanopyApples.<anonymous>' call
      var i = checkIndexOverflow(_unary__edvuaz);
      var sp = spots.get_c1px32_k$(i % spots.get_size_woubt6_k$() | 0);
      var moodCol = Companion_instance_11.fromIndex_u33i0g_k$(item.mood_1.toInt_1tsl84_k$()).appleColor_1;
      var tmp0_safe_receiver = $this.spawnTimesSec_1.get_wei43m_k$(item.id_1);
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        // Inline function 'com.example.threed.AppleTree3DSceneRenderer.buildOuterCanopyApples.<anonymous>.<anonymous>' call
        var dt = timeSec - tmp0_safe_receiver;
        tmp = (0.0 <= dt ? dt <= 1.05 : false) ? dt : null;
      }
      var age = tmp;
      var tmp$ret$2 = new Apple3DPlacement(item.id_1, sp.first_1, sp.second_1, sp.third_1, moodCol.red_1, moodCol.green_1, moodCol.blue_1, item.harvested_1, 0.96, age);
      destination.add_utx5q5_k$(tmp$ret$2);
    }
    return destination;
  }
  function AppleTree3DSceneRenderer() {
    this.sessions_1 = emptyList();
    this.pickedSessionId_1 = null;
    this.newlyGrownId_1 = null;
    this.basketCount_1 = 0;
    this.latestHits_1 = emptyList();
    this.initializedSeen_1 = false;
    this.seenAppleIds_1 = HashSet_init_$Create$();
    this.spawnTimesSec_1 = HashMap_init_$Create$();
    this.proj_1 = Mat4_instance.create_md4cuc_k$();
    this.view_1 = Mat4_instance.create_md4cuc_k$();
  }
  protoOf(AppleTree3DSceneRenderer).findHitApple_h24nhk_k$ = function (tapX, tapY, radiusPx) {
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = this.latestHits_1;
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      // Inline function 'com.example.threed.AppleTree3DSceneRenderer.findHitApple.<anonymous>' call
      var tmp0_0 = tapX - element.screenX_1;
      // Inline function 'kotlin.math.hypot' call
      var y = tapY - element.screenY_1;
      if (hypot(tmp0_0, y) <= radiusPx) {
        destination.add_utx5q5_k$(element);
      }
    }
    var tmp$ret$4;
    $l$block_0: {
      // Inline function 'kotlin.collections.minByOrNull' call
      var iterator = destination.iterator_jk1svi_k$();
      if (!iterator.hasNext_bitz1p_k$()) {
        tmp$ret$4 = null;
        break $l$block_0;
      }
      var minElem = iterator.next_20eer_k$();
      if (!iterator.hasNext_bitz1p_k$()) {
        tmp$ret$4 = minElem;
        break $l$block_0;
      }
      // Inline function 'com.example.threed.AppleTree3DSceneRenderer.findHitApple.<anonymous>' call
      var minValue = minElem.ndcZ_1;
      do {
        var e = iterator.next_20eer_k$();
        // Inline function 'com.example.threed.AppleTree3DSceneRenderer.findHitApple.<anonymous>' call
        var v = e.ndcZ_1;
        if (compareTo(minValue, v) > 0) {
          minElem = e;
          minValue = v;
        }
      }
       while (iterator.hasNext_bitz1p_k$());
      tmp$ret$4 = minElem;
    }
    var tmp0_safe_receiver = tmp$ret$4;
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.session_1;
  };
  protoOf(AppleTree3DSceneRenderer).render_3r9wms_k$ = function (shader, width, height, timeSec, yawDeg, pitchDeg, zoom) {
    var list = this.sessions_1;
    var hour = Companion_instance_14.getInstance_rhh4hh_k$().get_c1px32_k$(11);
    var isNight = hour >= 19 || hour < 6;
    shader.beginFrame$default_6w91bu_k$(isNight ? 0.16 : 0.62, isNight ? 0.22 : 0.84, isNight ? 0.45 : 0.96, 1.6, 3.4, 2.4);
    var aspect = width / coerceAtLeast(height, 1.0);
    Mat4_instance.perspective_1r2ivg_k$(this.proj_1, 38.0, aspect, 0.2, 35.0);
    var eye = Mat4_instance.orbitEye_jkodl3_k$(yawDeg, pitchDeg, coerceIn(3.75 / zoom, 2.2, 5.8), 0.0, 0.86, 0.0);
    Mat4_instance.lookAt$default_bcm2f1_k$(this.view_1, eye[0], eye[1], eye[2], 0.0, 0.86, 0.0);
    Mat4_instance.multiply_elucws_k$(shader.viewProjMatrix_1, this.proj_1, this.view_1);
    var sunM = shader.buildModel$default_5tt3gh_k$(1.3, 2.0, -1.8, VOID, VOID, VOID, 0.2, 0.2, 0.2);
    shader.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), sunM, 1.0, 0.88, 0.44, VOID, 0.95);
    Solace3DParts_getInstance().drawFloatingIsland_sq1flq_k$(shader, 1.15, 0.13, timeSec, isNight);
    var inductionVariable = 0;
    if (inductionVariable < 6)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = i * (2.0 * 3.141592653589793 / 6.0) + 0.4;
        // Inline function 'kotlin.math.cos' call
        var fx = Math.cos(a) * 0.72;
        // Inline function 'kotlin.math.sin' call
        var fz = Math.sin(a) * 0.72;
        // Inline function 'kotlin.math.sin' call
        var x = timeSec * 2.2 + i;
        var sway = Math.sin(x) * 7.0;
        Solace3DParts_getInstance().drawWildflower3D_eyco60_k$(shader, fx, 0.09, fz, 1.0, 0.84, 0.38, sway);
      }
       while (inductionVariable < 6);
    var newId = this.newlyGrownId_1;
    if (!this.initializedSeen_1) {
      var _iterator__ex2g4s = list.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var sess = _iterator__ex2g4s.next_20eer_k$();
        if (!(sess.id_1 === newId)) {
          this.seenAppleIds_1.add_utx5q5_k$(sess.id_1);
        }
      }
      this.initializedSeen_1 = true;
    }
    var _iterator__ex2g4s_0 = list.iterator_jk1svi_k$();
    while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
      var sess_0 = _iterator__ex2g4s_0.next_20eer_k$();
      if (!this.seenAppleIds_1.contains_aljjnj_k$(sess_0.id_1)) {
        this.seenAppleIds_1.add_utx5q5_k$(sess_0.id_1);
        var tmp3 = this.spawnTimesSec_1;
        // Inline function 'kotlin.collections.set' call
        var key = sess_0.id_1;
        tmp3.put_4fpzoq_k$(key, timeSec);
      } else {
        var tmp;
        if (sess_0.id_1 === newId) {
          var tmp6 = this.spawnTimesSec_1;
          // Inline function 'kotlin.collections.contains' call
          // Inline function 'kotlin.collections.containsKey' call
          var key_0 = sess_0.id_1;
          tmp = !(isInterface(tmp6, KtMap) ? tmp6 : THROW_CCE()).containsKey_aw81wo_k$(key_0);
        } else {
          tmp = false;
        }
        if (tmp) {
          var tmp8 = this.spawnTimesSec_1;
          // Inline function 'kotlin.collections.set' call
          var key_1 = sess_0.id_1;
          tmp8.put_4fpzoq_k$(key_1, timeSec);
        }
      }
    }
    var placements = buildOuterCanopyApples(this, list, timeSec);
    var rawHits = ArrayList_init_$Create$_0(placements.get_size_woubt6_k$());
    // Inline function 'kotlin.math.sin' call
    var x_0 = timeSec * 1.15;
    var swayDeg = Math.sin(x_0) * 1.8;
    Solace3DParts_getInstance().drawAppleTree3D_tivyka_k$(shader, 0.0, 0.1, 0.0, 1.28, swayDeg, timeSec, placements, this.pickedSessionId_1, newId, this.basketCount_1 > 0, width, height, rawHits);
    // Inline function 'kotlin.collections.associateBy' call
    var capacity = coerceAtLeast_1(mapCapacity(collectionSizeOrDefault(list, 10)), 16);
    // Inline function 'kotlin.collections.associateByTo' call
    var destination = LinkedHashMap_init_$Create$_0(capacity);
    var _iterator__ex2g4s_1 = list.iterator_jk1svi_k$();
    while (_iterator__ex2g4s_1.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s_1.next_20eer_k$();
      // Inline function 'com.example.threed.AppleTree3DSceneRenderer.render.<anonymous>' call
      var tmp$ret$6 = element.id_1;
      destination.put_4fpzoq_k$(tmp$ret$6, element);
    }
    var byId = destination;
    var tmp_0 = this;
    // Inline function 'kotlin.collections.mapNotNull' call
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination_0 = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s_2 = rawHits.iterator_jk1svi_k$();
    while (_iterator__ex2g4s_2.hasNext_bitz1p_k$()) {
      var element_0 = _iterator__ex2g4s_2.next_20eer_k$();
      // Inline function 'kotlin.collections.mapNotNullTo.<anonymous>' call
      var tmp$ret$9;
      $l$block: {
        // Inline function 'com.example.threed.AppleTree3DSceneRenderer.render.<anonymous>' call
        var pl = element_0.component1_7eebsc_k$();
        var sp = element_0.component2_7eebsb_k$();
        var tmp0_elvis_lhs = byId.get_wei43m_k$(pl.id_1);
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          tmp$ret$9 = null;
          break $l$block;
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        var sess_1 = tmp_1;
        tmp$ret$9 = new TreeAppleHit(sess_1, sp.x_1, sp.y_1, sp.ndcZ_1);
      }
      var tmp0_safe_receiver = tmp$ret$9;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.collections.mapNotNullTo.<anonymous>.<anonymous>' call
        destination_0.add_utx5q5_k$(tmp0_safe_receiver);
      }
    }
    tmp_0.latestHits_1 = destination_0;
  };
  function Companion_11(type) {
    this.type_1 = type;
  }
  protoOf(Companion_11).toString = function () {
    return 'Companion(type=' + this.type_1.toString() + ')';
  };
  protoOf(Companion_11).hashCode = function () {
    return this.type_1.hashCode();
  };
  protoOf(Companion_11).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Companion_11))
      return false;
    var tmp0_other_with_cast = other instanceof Companion_11 ? other : THROW_CCE();
    if (!this.type_1.equals(tmp0_other_with_cast.type_1))
      return false;
    return true;
  };
  function Decor(item) {
    this.item_1 = item;
  }
  protoOf(Decor).toString = function () {
    return 'Decor(item=' + this.item_1.toString() + ')';
  };
  protoOf(Decor).hashCode = function () {
    return this.item_1.hashCode();
  };
  protoOf(Decor).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Decor))
      return false;
    var tmp0_other_with_cast = other instanceof Decor ? other : THROW_CCE();
    if (!this.item_1.equals(tmp0_other_with_cast.item_1))
      return false;
    return true;
  };
  function ShopItem3DSceneRenderer() {
    this.target_1 = new Companion_11(CompanionType_BUNNY_getInstance());
    this.proj_1 = Mat4_instance.create_md4cuc_k$();
    this.view_1 = Mat4_instance.create_md4cuc_k$();
  }
  protoOf(ShopItem3DSceneRenderer).render_3r9wms_k$ = function (shader, width, height, timeSec, yawDeg, pitchDeg, zoom) {
    shader.beginFrame$default_6w91bu_k$(0.72, 0.9, 0.98, 1.6, 2.8, 2.5);
    var aspect = width / coerceAtLeast(height, 1.0);
    Mat4_instance.perspective_1r2ivg_k$(this.proj_1, 36.0, aspect, 0.2, 25.0);
    var t = this.target_1;
    var tmp;
    if (t instanceof Decor) {
      switch (t.item_1.ordinal_1) {
        case 5:
          tmp = 0.56;
          break;
        case 3:
        case 4:
          tmp = 0.42;
          break;
        default:
          tmp = 0.28;
          break;
      }
    } else {
      if (t instanceof Companion_11) {
        tmp = 0.24;
      } else {
        noWhenBranchMatchedException();
      }
    }
    var focusY = tmp;
    var t_0 = this.target_1;
    var tmp_0;
    if (t_0 instanceof Decor) {
      switch (t_0.item_1.ordinal_1) {
        case 5:
        case 4:
        case 3:
          tmp_0 = 2.35;
          break;
        default:
          tmp_0 = 1.95;
          break;
      }
    } else {
      if (t_0 instanceof Companion_11) {
        tmp_0 = 1.85;
      } else {
        noWhenBranchMatchedException();
      }
    }
    var dist = tmp_0;
    var eye = Mat4_instance.orbitEye_jkodl3_k$(yawDeg, pitchDeg, dist / zoom, 0.0, focusY, 0.0);
    Mat4_instance.lookAt$default_bcm2f1_k$(this.view_1, eye[0], eye[1], eye[2], 0.0, focusY, 0.0);
    Mat4_instance.multiply_elucws_k$(shader.viewProjMatrix_1, this.proj_1, this.view_1);
    Solace3DParts_getInstance().drawFloatingIsland_sq1flq_k$(shader, 0.62, 0.08, timeSec, false);
    var t_1 = this.target_1;
    if (t_1 instanceof Companion_11) {
      Solace3DParts_getInstance().drawCompanion3D$default_k5t15w_k$(shader, t_1.type_1, 0.0, 0.06, 0.0, 1.28, 0.0, false, 0.0, timeSec);
    } else {
      if (t_1 instanceof Decor) {
        var baseY = t_1.item_1.equals(DecorItem_BALLOON_getInstance()) ? 0.16 : 0.06;
        Solace3DParts_getInstance().drawDecorItem3D_7ctlcj_k$(shader, t_1.item_1, 0.0, baseY, 0.0, 1.18, false, timeSec);
      } else {
        noWhenBranchMatchedException();
      }
    }
  };
  function get_sh() {
    _init_properties_api_kt__c2p01k();
    var tmp0 = sh$delegate;
    // Inline function 'kotlin.getValue' call
    sh$factory();
    return tmp0.get_value_j01efc_k$();
  }
  var sh$delegate;
  function get_meadow() {
    _init_properties_api_kt__c2p01k();
    return meadow;
  }
  var meadow;
  function get_tree() {
    _init_properties_api_kt__c2p01k();
    return tree;
  }
  var tree;
  function get_shop() {
    _init_properties_api_kt__c2p01k();
    return shop;
  }
  var shop;
  function set_hits(_set____db54di) {
    _init_properties_api_kt__c2p01k();
    hits = _set____db54di;
  }
  function get_hits() {
    _init_properties_api_kt__c2p01k();
    return hits;
  }
  var hits;
  function set_treeGrow(_set____db54di) {
    _init_properties_api_kt__c2p01k();
    treeGrow = _set____db54di;
  }
  function get_treeGrow() {
    _init_properties_api_kt__c2p01k();
    return treeGrow;
  }
  var treeGrow;
  function set_treeSeason(_set____db54di) {
    _init_properties_api_kt__c2p01k();
    treeSeason = _set____db54di;
  }
  function get_treeSeason() {
    _init_properties_api_kt__c2p01k();
    return treeSeason;
  }
  var treeSeason;
  function init(gl) {
    _init_properties_api_kt__c2p01k();
    GLES20_getInstance().g_1 = gl;
  }
  function draw(kind, s, w, h, t, yaw, pitch) {
    _init_properties_api_kt__c2p01k();
    GLES20_getInstance().g_1.viewport(0, 0, w, h);
    switch (kind) {
      case 'meadow':
        var tmp = get_meadow();
        var tmp_0 = s.progress;
        var tmp_1 = (!(tmp_0 == null) ? typeof tmp_0 === 'number' : false) ? tmp_0 : THROW_CCE();
        var tmp_2 = s.running;
        var tmp_3 = (!(tmp_2 == null) ? typeof tmp_2 === 'boolean' : false) ? tmp_2 : THROW_CCE();
        var tmp_4 = s.paused;
        var tmp_5 = (!(tmp_4 == null) ? typeof tmp_4 === 'boolean' : false) ? tmp_4 : THROW_CCE();
        var tmp_6 = s.count;
        var tmp_7 = (!(tmp_6 == null) ? typeof tmp_6 === 'number' : false) ? tmp_6 : THROW_CCE();
        var tmp_8 = s.streak;
        var tmp_9 = (!(tmp_8 == null) ? typeof tmp_8 === 'number' : false) ? tmp_8 : THROW_CCE();
        var tmp_10 = Companion_instance_12;
        var tmp_11 = s.pet;
        var tmp_12 = tmp_10.fromId_5lx791_k$((!(tmp_11 == null) ? typeof tmp_11 === 'string' : false) ? tmp_11 : THROW_CCE());
        var tmp_13 = s.owned;
        var tmp_14 = toList((!(tmp_13 == null) ? isArray(tmp_13) : false) ? tmp_13 : THROW_CCE());
        // Inline function 'kotlin.collections.map' call

        var this_0 = takeLast(list(s.sessions), 8);
        // Inline function 'kotlin.collections.mapTo' call

        var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
        var _iterator__ex2g4s = this_0.iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var item = _iterator__ex2g4s.next_20eer_k$();
          // Inline function 'com.example.threed.draw.<anonymous>' call
          var tmp$ret$0 = Companion_instance_11.fromIndex_u33i0g_k$(item.mood_1.toInt_1tsl84_k$()).appleColor_1;
          destination.add_utx5q5_k$(tmp$ret$0);
        }

        tmp.state_1 = new Meadow3DState(tmp_1, tmp_3, tmp_5, tmp_7, tmp_9, tmp_12, tmp_14, destination);
        var tmp_15 = get_meadow();
        var tmp_16 = get_sh();
        var tmp_17;
        var tmp_18;
        var tmp_19 = s.owned;
        if (contains((!(tmp_19 == null) ? isArray(tmp_19) : false) ? tmp_19 : THROW_CCE(), 'islet')) {
          tmp_18 = true;
        } else {
          var tmp_20 = s.owned;
          tmp_18 = contains((!(tmp_20 == null) ? isArray(tmp_20) : false) ? tmp_20 : THROW_CCE(), 'rainbow');
        }

        if (tmp_18) {
          tmp_17 = 0.72;
        } else {
          tmp_17 = 1.0;
        }

        tmp_15.render_3r9wms_k$(tmp_16, w, h, t, yaw, pitch, tmp_17);
        var tmp_21 = get_sh();
        var tmp_22 = s.owned;
        drawExtras(tmp_21, toList((!(tmp_22 == null) ? isArray(tmp_22) : false) ? tmp_22 : THROW_CCE()), t);
        break;
      case 'tree':
        get_tree().sessions_1 = takeLast(list(s.sessions), 60);
        get_tree().render_3r9wms_k$(get_sh(), w, h, t, yaw, pitch, 0.92);
        var tmp_23 = s.weeks;
        baskets(w, h, (!(tmp_23 == null) ? isArray(tmp_23) : false) ? tmp_23 : THROW_CCE());
        break;
      default:
        var tmp_24 = get_EXTRA_IDS();
        var tmp_25 = s.id;
        if (tmp_24.contains_aljjnj_k$((!(tmp_25 == null) ? typeof tmp_25 === 'string' : false) ? tmp_25 : THROW_CCE())) {
          var tmp_26 = get_sh();
          var tmp_27 = s.id;
          extraPreview(tmp_26, (!(tmp_27 == null) ? typeof tmp_27 === 'string' : false) ? tmp_27 : THROW_CCE(), w, h, t, yaw);
        } else {
          var tmp_28 = Companion_instance_13;
          var tmp_29 = s.id;
          var d = tmp_28.findById_ofp01b_k$((!(tmp_29 == null) ? typeof tmp_29 === 'string' : false) ? tmp_29 : THROW_CCE());
          var tmp_30 = get_shop();
          var tmp_31;
          if (!(d == null)) {
            tmp_31 = new Decor(d);
          } else {
            var tmp_32 = Companion_instance_12;
            var tmp_33 = s.id;
            tmp_31 = new Companion_11(tmp_32.fromId_5lx791_k$((!(tmp_33 == null) ? typeof tmp_33 === 'string' : false) ? tmp_33 : THROW_CCE()));
          }
          tmp_30.target_1 = tmp_31;
          get_shop().render_3r9wms_k$(get_sh(), w, h, t, yaw, 16.0, 1.0);
        }

        break;
    }
  }
  function pick(x, y, r) {
    _init_properties_api_kt__c2p01k();
    var tmp0_safe_receiver = get_tree().findHitApple_h24nhk_k$(x, y, r);
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.id_1;
  }
  function pickBasket(x, y, r) {
    _init_properties_api_kt__c2p01k();
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = get_hits();
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      // Inline function 'com.example.threed.pickBasket.<anonymous>' call
      var tmp0_0 = x - element.second_1.x_1;
      // Inline function 'kotlin.math.hypot' call
      var y_0 = y - element.second_1.y_1;
      if (hypot(tmp0_0, y_0) < r) {
        destination.add_utx5q5_k$(element);
      }
    }
    var tmp$ret$4;
    $l$block_0: {
      // Inline function 'kotlin.collections.minByOrNull' call
      var iterator = destination.iterator_jk1svi_k$();
      if (!iterator.hasNext_bitz1p_k$()) {
        tmp$ret$4 = null;
        break $l$block_0;
      }
      var minElem = iterator.next_20eer_k$();
      if (!iterator.hasNext_bitz1p_k$()) {
        tmp$ret$4 = minElem;
        break $l$block_0;
      }
      // Inline function 'com.example.threed.pickBasket.<anonymous>' call
      var minValue = minElem.second_1.ndcZ_1;
      do {
        var e = iterator.next_20eer_k$();
        // Inline function 'com.example.threed.pickBasket.<anonymous>' call
        var v = e.second_1.ndcZ_1;
        if (compareTo(minValue, v) > 0) {
          minElem = e;
          minValue = v;
        }
      }
       while (iterator.hasNext_bitz1p_k$());
      tmp$ret$4 = minElem;
    }
    var tmp0_safe_receiver = tmp$ret$4;
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.first_1;
  }
  function setTree(g, s) {
    _init_properties_api_kt__c2p01k();
    set_treeGrow(g);
    set_treeSeason(s);
  }
  function rad(d) {
    _init_properties_api_kt__c2p01k();
    return d * 3.141592653589793 / 180;
  }
  function deg(d) {
    _init_properties_api_kt__c2p01k();
    return d * 180 / 3.141592653589793;
  }
  function ball(x, y, z, sx, sy, sz, r, g, b, ry, rz, glow) {
    ry = ry === VOID ? 0.0 : ry;
    rz = rz === VOID ? 0.0 : rz;
    glow = glow === VOID ? 0.0 : glow;
    _init_properties_api_kt__c2p01k();
    return get_sh().draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), get_sh().buildModel$default_5tt3gh_k$(x, y, z, VOID, ry, rz, sx, sy, sz), r, g, b, VOID, glow);
  }
  function list(a) {
    _init_properties_api_kt__c2p01k();
    // Inline function 'kotlin.collections.map' call
    var this_0 = (!(a == null) ? isArray(a) : false) ? a : THROW_CCE();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(this_0.length);
    var inductionVariable = 0;
    var last = this_0.length;
    while (inductionVariable < last) {
      var item = this_0[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'com.example.threed.list.<anonymous>' call
      var tmp = item.id;
      var tmp_0 = (!(tmp == null) ? typeof tmp === 'string' : false) ? tmp : THROW_CCE();
      var tmp_1 = item.mood;
      var tmp_2 = toLong((!(tmp_1 == null) ? typeof tmp_1 === 'number' : false) ? tmp_1 : THROW_CCE());
      var tmp_3 = item.h == 1;
      var tmp_4 = item.seconds;
      var tmp$ret$0 = new FocusSession(tmp_0, tmp_2, tmp_3, toLong((!(tmp_4 == null) ? typeof tmp_4 === 'number' : false) ? tmp_4 : THROW_CCE()));
      destination.add_utx5q5_k$(tmp$ret$0);
    }
    return destination;
  }
  function drawTrolley(item, out, w, h) {
    var M = SolaceMeshes_getInstance(), box = M.get_box_18j8ny_k$(), cyl = M.get_cylinder_xg5x27_k$(), pot = M.get_basketMesh_85p1us_k$();
    var cz = 0.82;
    function part(mesh, x, y, z, sx, sy, sz, c, rx, rz) {
      get_sh().draw$default_fwjqr_k$(mesh, get_sh().buildModel$default_5tt3gh_k$(x, y, cz + z, rx || 0.0, VOID, rz || 0.0, sx, sy, sz), c[0], c[1], c[2]);
    }
    var green = [0.25, 0.6, 0.45], rim = [0.98, 0.8, 0.3], wood = [0.55, 0.34, 0.17], tyre = [0.17, 0.15, 0.15];
    part(box, 0.0, 0.135, 0.0, 0.5, 0.035, 0.27, green);
    for (var s = -1; s <= 1; s += 2) {
      part(box, 0.0, 0.185, s * 0.135, 0.52, 0.085, 0.025, green);
      part(box, 0.0, 0.232, s * 0.138, 0.54, 0.018, 0.034, rim);
      part(box, s * 0.255, 0.185, 0.0, 0.025, 0.085, 0.27, green);
      part(box, s * 0.258, 0.232, 0.0, 0.034, 0.018, 0.29, rim);
      part(cyl, -0.15, 0.085, s * 0.172, 0.085, 0.022, 0.085, tyre, 90.0, 0);
      part(cyl, -0.15, 0.085, s * 0.19, 0.032, 0.016, 0.032, rim, 90.0, 0);
      part(box, -0.33, 0.235, s * 0.1, 0.2, 0.022, 0.022, wood, 0, -38.0);
      part(box, 0.29, 0.11, s * 0.038, 0.022, 0.1, 0.016, wood);
    }
    part(box, 0.265, 0.155, 0.0, 0.07, 0.022, 0.09, wood);
    part(cyl, 0.29, 0.065, 0.0, 0.065, 0.022, 0.065, tyre, 90.0, 0);
    part(cyl, 0.29, 0.065, 0.0, 0.024, 0.03, 0.024, rim, 90.0, 0);
    part(cyl, -0.41, 0.298, 0.0, 0.019, 0.125, 0.019, wood, 90.0, 0);
    var moods = item.moods, load = Math.max(1, Math.min(6, item.load | 0));
    for (var k = 0; k < load; k++) {
      var bx = -0.158 + (k % 3) * 0.158, bz = k < 3 ? -0.062 : 0.062;
      part(pot, bx, 0.205, bz, 0.07, 0.055, 0.062, [0.76, 0.5, 0.26]);
      for (var j = 0; j < 5; j++) {
        var c = Companion_instance_11.fromIndex_u33i0g_k$(moods[(k * 5 + j) % moods.length]).appleColor_1;
        var q = j * 1.2566;
        ball(bx + (j ? Math.cos(q) * 0.037 : 0.0), j ? 0.265 : 0.29, cz + bz + (j ? Math.sin(q) * 0.032 : 0.0), 0.033, 0.031, 0.033, c.red_1, c.green_1, c.blue_1, VOID, VOID, 0.1);
      }
    }
    for (var n = -1; n <= 1; n++) {
      var p = Mat4_instance.projectToScreen_e9v3ts_k$(n * 0.22, 0.2, cz, get_sh().viewProjMatrix_1, w, h);
      if (p != null) out.add_utx5q5_k$(to(item.key, p));
    }
  }
  function baskets(w, h, weeks) {
    _init_properties_api_kt__c2p01k();
    var out = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEachIndexed' call
    var hasTrolley = false;
    var _all = take(weeks, 13).iterator_jk1svi_k$();
    while (_all.hasNext_bitz1p_k$()) if (_all.next_20eer_k$().kind === 'old') hasTrolley = true;
    var index = 0;
    var _iterator__ex2g4s = take(weeks, 13).iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var item = _iterator__ex2g4s.next_20eer_k$();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      // Inline function 'com.example.threed.baskets.<anonymous>' call
      var i = checkIndexOverflow(_unary__edvuaz);
      var a = hasTrolley ? (0.75 + (i / 2 | 0) * 0.45) * ((i % 2 | 0) === 1 ? -1.0 : 1.0) : ((i + 1 | 0) / 2 | 0) * 0.5236 * ((i % 2 | 0) === 1 ? 1.0 : -1.0);
      if (item.kind === 'old') {
        drawTrolley(item, out, w, h);
        continue;
      }
      // Inline function 'kotlin.math.sin' call
      var x = Math.sin(a) * 0.82;
      // Inline function 'kotlin.math.cos' call
      var z = Math.cos(a) * 0.82;
      get_sh().draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_basketMesh_85p1us_k$(), get_sh().buildModel$default_5tt3gh_k$(x, 0.11, z, VOID, VOID, VOID, 0.15, 0.12, 0.15), item.kind === 'old' ? 0.95 : item.kind === 'month' ? 0.56 : 0.76, item.kind === 'old' ? 0.73 : item.kind === 'month' ? 0.33 : 0.5, item.kind === 'old' ? 0.22 : item.kind === 'month' ? 0.17 : 0.26);
      get_sh().draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_ring_wotojd_k$(), get_sh().buildModel$default_5tt3gh_k$(x, 0.23, z, 0.0, VOID, VOID, 0.152, 0.152, 0.152), 0.55, 0.34, 0.15);
      var tmp = item.moods;
      var moods = (!(tmp == null) ? isArray(tmp) : false) ? tmp : THROW_CCE();
      var inductionVariable = 0;
      var last = coerceIn_0(moods.length, 10, 14);
      if (inductionVariable < last)
        do {
          var j = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var c = Companion_instance_11.fromIndex_u33i0g_k$(moods[j % moods.length | 0]).appleColor_1;
          var q = j * 2.39996;
          // Inline function 'kotlin.math.sqrt' call
          var d = 0.034 * Math.sqrt(j);
          // Inline function 'kotlin.math.cos' call
          var tmp_0 = x + Math.cos(q) * d;
          var tmp_1 = 0.255 - j * 0.003;
          // Inline function 'kotlin.math.sin' call
          var tmp$ret$4 = Math.sin(q);
          ball(tmp_0, tmp_1, z + tmp$ret$4 * d, 0.047, 0.044, 0.047, c.red_1, c.green_1, c.blue_1, VOID, VOID, 0.08);
        }
         while (inductionVariable < last);
      var tmp0_safe_receiver = Mat4_instance.projectToScreen_e9v3ts_k$(x, 0.2, z, get_sh().viewProjMatrix_1, w, h);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        // Inline function 'com.example.threed.baskets.<anonymous>.<anonymous>' call
        var tmp_2 = item.key;
        out.add_utx5q5_k$(to((!(tmp_2 == null) ? typeof tmp_2 === 'string' : false) ? tmp_2 : THROW_CCE(), tmp0_safe_receiver));
      }
    }
    set_hits(out);
  }
  function sh$delegate$lambda() {
    _init_properties_api_kt__c2p01k();
    // Inline function 'kotlin.also' call
    var this_0 = new Toy3DShader();
    // Inline function 'com.example.threed.sh$delegate.<anonymous>.<anonymous>' call
    this_0.init_1xdsg_k$();
    return this_0;
  }
  function sh$factory() {
    return getPropertyCallableRef('sh', 0, KProperty0, function () {
      return get_sh();
    }, null);
  }
  var properties_initialized_api_kt_zfwuc6;
  function _init_properties_api_kt__c2p01k() {
    if (!properties_initialized_api_kt_zfwuc6) {
      properties_initialized_api_kt_zfwuc6 = true;
      sh$delegate = lazy(sh$delegate$lambda);
      meadow = new Meadow3DSceneRenderer();
      tree = new AppleTree3DSceneRenderer();
      shop = new ShopItem3DSceneRenderer();
      // Inline function 'kotlin.collections.listOf' call
      hits = emptyList();
      treeGrow = 1.0;
      treeSeason = 1;
    }
  }
  function get_MoodToughColor() {
    _init_properties_colors_kt__ji64i8();
    return MoodToughColor;
  }
  var MoodToughColor;
  function get_MoodOkayColor() {
    _init_properties_colors_kt__ji64i8();
    return MoodOkayColor;
  }
  var MoodOkayColor;
  function get_MoodGoodColor() {
    _init_properties_colors_kt__ji64i8();
    return MoodGoodColor;
  }
  var MoodGoodColor;
  function get_MoodOnFireColor() {
    _init_properties_colors_kt__ji64i8();
    return MoodOnFireColor;
  }
  var MoodOnFireColor;
  var properties_initialized_colors_kt_z8xf4i;
  function _init_properties_colors_kt__ji64i8() {
    if (!properties_initialized_colors_kt_z8xf4i) {
      properties_initialized_colors_kt_z8xf4i = true;
      MoodToughColor = new Color(new Long(-605135, 0));
      MoodOkayColor = new Color(new Long(-30682, 0));
      MoodGoodColor = new Color(new Long(-1555398, 0));
      MoodOnFireColor = new Color(new Long(-34136, 0));
    }
  }
  function get_EXTRA_IDS() {
    _init_properties_extras_kt__sgr6ql();
    return EXTRA_IDS;
  }
  var EXTRA_IDS;
  function sp(s, x, y, z, a, b, c, r, g, bl, e) {
    e = e === VOID ? 0.0 : e;
    _init_properties_extras_kt__sgr6ql();
    return s.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_sphere_jlc5p2_k$(), s.buildModel$default_5tt3gh_k$(x, y, z, VOID, VOID, VOID, a, b, c), r, g, bl, VOID, e);
  }
  function cy(s, x, y, z, a, b, c, r, g, bl) {
    _init_properties_extras_kt__sgr6ql();
    return s.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_cylinder_xg5x27_k$(), s.buildModel$default_5tt3gh_k$(x, y - b / 2.0, z, VOID, VOID, VOID, a, b, c), r, g, bl);
  }
  function cn(s, x, y, z, a, b, c, r, g, bl) {
    _init_properties_extras_kt__sgr6ql();
    return s.draw$default_fwjqr_k$(SolaceMeshes_getInstance().get_cone_wok86k_k$(), s.buildModel$default_5tt3gh_k$(x, y, z, VOID, VOID, VOID, a, b, c), r, g, bl);
  }
  function drawExtra(s, id, x, y, z, k, t) {
    _init_properties_extras_kt__sgr6ql();
    switch (id) {
      case 'mushrooms':
        // Inline function 'kotlin.floatArrayOf' call

        var tmp = new Float32Array([0.0, 0.0, 0.16]);
        // Inline function 'kotlin.floatArrayOf' call

        var tmp_0 = new Float32Array([0.15, 0.07, 0.1]);
        // Inline function 'kotlin.floatArrayOf' call

        var tmp$ret$2 = new Float32Array([-0.11, 0.1, 0.08]);
        var iterator = listOf_0([tmp, tmp_0, tmp$ret$2]).iterator_jk1svi_k$();
        var index = 0;
        while (iterator.hasNext_bitz1p_k$()) {
          var i = index;
          index = index + 1 | 0;
          var m = iterator.next_20eer_k$();
          var h = m[2] * k;
          var px = x + m[0] * k;
          var pz = z + m[1] * k;
          cy(s, px, y + h / 2, pz, 0.035 * k, h, 0.035 * k, 0.96, 0.92, 0.82);
          sp(s, px, y + h, pz, 0.035 + h * 0.35, 0.03 + h * 0.22, 0.035 + h * 0.35, 0.86, 0.2, 0.2);
          sp(s, px + 0.03 * k, y + h + 0.03 * k, pz, 0.018 * k, 0.012 * k, 0.018 * k, 1.0, 1.0, 1.0);
        }

        break;
      case 'fireflies':
        var inductionVariable = 0;
        if (inductionVariable < 14)
          do {
            var i_0 = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var a = t * 0.3 + i_0 * 0.45;
            var r = (0.85 + (i_0 % 4 | 0) * 0.18) * k;
            // Inline function 'kotlin.math.cos' call
            var tmp_1 = x + Math.cos(a) * r;
            // Inline function 'kotlin.math.sin' call
            var x_0 = t * 1.3 + i_0;
            var tmp_2 = y + (0.3 + 0.22 * Math.sin(x_0)) * k;
            // Inline function 'kotlin.math.sin' call
            var tmp_3 = z + Math.sin(a) * r;
            // Inline function 'kotlin.math.sin' call
            var x_1 = t * 3.0 + i_0 * 2.0;
            var tmp$ret$6 = Math.sin(x_1);
            sp(s, tmp_1, tmp_2, tmp_3, 0.022, 0.022, 0.022, 1.0, 0.95, 0.5, 0.6 + 0.4 * tmp$ret$6);
          }
           while (inductionVariable < 14);
        break;
      case 'fountain':
        cy(s, x, y + 0.05 * k, z, 0.34 * k, 0.1 * k, 0.34 * k, 0.68, 0.66, 0.62);
        cy(s, x, y + 0.1 * k, z, 0.28 * k, 0.02 * k, 0.28 * k, 0.5, 0.8, 0.95);
        cy(s, x, y + 0.2 * k, z, 0.05 * k, 0.22 * k, 0.05 * k, 0.7, 0.68, 0.64);
        sp(s, x, y + 0.33 * k, z, 0.1 * k, 0.04 * k, 0.1 * k, 0.6, 0.85, 1.0);
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 8)
          do {
            var i_1 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var p = (t * 1.2 + i_1 / 8.0) % 1.0;
            var a_0 = i_1 * 0.785;
            var r_0 = (0.04 + p * 0.2) * k;
            // Inline function 'kotlin.math.cos' call
            var tmp_4 = x + Math.cos(a_0) * r_0;
            // Inline function 'kotlin.math.sin' call
            var x_2 = p * 3.141592653589793;
            var tmp_5 = y + (0.36 + Math.sin(x_2) * 0.14 - p * 0.1) * k;
            // Inline function 'kotlin.math.sin' call
            var tmp$ret$9 = Math.sin(a_0);
            sp(s, tmp_4, tmp_5, z + tmp$ret$9 * r_0, 0.018 * k, 0.018 * k, 0.018 * k, 0.6, 0.85, 1.0, 0.3);
          }
           while (inductionVariable_0 < 8);
        break;
      case 'gazebo':
        cy(s, x, y + 0.03 * k, z, 0.42 * k, 0.06 * k, 0.42 * k, 0.84, 0.74, 0.58);
        var _iterator__ex2g4s = listOf_0([-1.0, 1.0]).iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var sx = _iterator__ex2g4s.next_20eer_k$();
          var _iterator__ex2g4s_0 = listOf_0([-1.0, 1.0]).iterator_jk1svi_k$();
          while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
            var sz = _iterator__ex2g4s_0.next_20eer_k$();
            cy(s, x + sx * 0.27 * k, y + 0.3 * k, z + sz * 0.27 * k, 0.035 * k, 0.48 * k, 0.035 * k, 0.96, 0.92, 0.84);
          }
        }

        cy(s, x, y + 0.56 * k, z, 0.36 * k, 0.04 * k, 0.36 * k, 0.93, 0.88, 0.78);
        cn(s, x, y + 0.54 * k, z, 0.5 * k, 0.34 * k, 0.5 * k, 0.84, 0.3, 0.26);
        sp(s, x, y + 0.9 * k, z, 0.045 * k, 0.045 * k, 0.045 * k, 1.0, 0.84, 0.38, 0.3);
        break;
      case 'islet':
        // Inline function 'kotlin.math.sin' call

        var x_3 = t * 0.8;
        var b = Math.sin(x_3) * 0.03 * k;
        sp(s, x, y + b, z, 0.55 * k, 0.1 * k, 0.55 * k, 0.48, 0.78, 0.4);
        sp(s, x, y - 0.16 * k + b, z, 0.5 * k, 0.26 * k, 0.5 * k, 0.5, 0.34, 0.2);
        cy(s, x, y + 0.2 * k + b, z, 0.05 * k, 0.3 * k, 0.05 * k, 0.5, 0.32, 0.19);
        sp(s, x, y + 0.44 * k + b, z, 0.24 * k, 0.2 * k, 0.24 * k, 0.28, 0.62, 0.3);
        sp(s, x + 0.12 * k, y + 0.36 * k + b, z + 0.06 * k, 0.16 * k, 0.13 * k, 0.16 * k, 0.3, 0.66, 0.32);
        sp(s, x + 0.14 * k, y + 0.4 * k + b, z + 0.12 * k, 0.035 * k, 0.035 * k, 0.035 * k, 0.9, 0.25, 0.2);
        break;
      case 'rainbow':
        // Inline function 'kotlin.floatArrayOf' call

        var tmp_6 = new Float32Array([0.95, 0.3, 0.3]);
        // Inline function 'kotlin.floatArrayOf' call

        var tmp_7 = new Float32Array([1.0, 0.6, 0.2]);
        // Inline function 'kotlin.floatArrayOf' call

        var tmp_8 = new Float32Array([1.0, 0.9, 0.35]);
        // Inline function 'kotlin.floatArrayOf' call

        var tmp_9 = new Float32Array([0.45, 0.8, 0.4]);
        // Inline function 'kotlin.floatArrayOf' call

        var tmp_10 = new Float32Array([0.35, 0.6, 0.95]);
        // Inline function 'kotlin.floatArrayOf' call

        var tmp$ret$16 = new Float32Array([0.6, 0.4, 0.85]);
        var cols = listOf_0([tmp_6, tmp_7, tmp_8, tmp_9, tmp_10, tmp$ret$16]);
        var iterator_0 = cols.iterator_jk1svi_k$();
        var index_0 = 0;
        while (iterator_0.hasNext_bitz1p_k$()) {
          var j = index_0;
          index_0 = index_0 + 1 | 0;
          var c = iterator_0.next_20eer_k$();
          var rr = (1.9 - j * 0.075) * k;
          var inductionVariable_1 = 0;
          if (inductionVariable_1 <= 30)
            do {
              var n = inductionVariable_1;
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              var a_1 = 3.141592653589793 * n / 30.0;
              // Inline function 'kotlin.math.cos' call
              var tmp_11 = x + Math.cos(a_1) * rr;
              // Inline function 'kotlin.math.sin' call
              var tmp$ret$18 = Math.sin(a_1);
              sp(s, tmp_11, y + tmp$ret$18 * rr * 0.85, z, 0.075 * k, 0.075 * k, 0.05 * k, c[0], c[1], c[2], 0.25);
            }
             while (inductionVariable_1 <= 30);
        }

        break;
    }
  }
  function drawExtras(s, owned, t) {
    _init_properties_extras_kt__sgr6ql();
    if (owned.contains_aljjnj_k$('mushrooms')) {
      drawExtra(s, 'mushrooms', 0.42, 0.13, -0.62, 0.9, t);
    }
    if (owned.contains_aljjnj_k$('fountain')) {
      drawExtra(s, 'fountain', -0.13, 0.12, 0.75, 0.85, t);
    }
    if (owned.contains_aljjnj_k$('gazebo')) {
      drawExtra(s, 'gazebo', 0.62, 0.13, 0.95, 0.7, t);
    }
    if (owned.contains_aljjnj_k$('fireflies')) {
      drawExtra(s, 'fireflies', 0.0, 0.1, 0.0, 1.0, t);
    }
    if (owned.contains_aljjnj_k$('islet')) {
      drawExtra(s, 'islet', 1.85, 0.32, -0.6, 1.0, t);
    }
    if (owned.contains_aljjnj_k$('rainbow')) {
      drawExtra(s, 'rainbow', 0.0, -0.25, -2.6, 1.0, t);
    }
  }
  function extraPreview(sh, id, w, h, t, yaw) {
    _init_properties_extras_kt__sgr6ql();
    sh.beginFrame$default_6w91bu_k$(0.72, 0.9, 0.98, 1.6, 2.8, 2.5);
    var p = Mat4_instance.create_md4cuc_k$();
    var v = Mat4_instance.create_md4cuc_k$();
    Mat4_instance.perspective_1r2ivg_k$(p, 36.0, w / h, 0.2, 25.0);
    var big = id === 'rainbow';
    var fy = big ? 0.5 : 0.28;
    var e = Mat4_instance.orbitEye_jkodl3_k$(yaw, 18.0, big ? 6.2 : 2.3, 0.0, fy, 0.0);
    Mat4_instance.lookAt$default_bcm2f1_k$(v, e[0], e[1], e[2], 0.0, fy, 0.0);
    Mat4_instance.multiply_elucws_k$(sh.viewProjMatrix_1, p, v);
    if (!(id === 'islet') && !(id === 'rainbow')) {
      Solace3DParts_getInstance().drawFloatingIsland_sq1flq_k$(sh, 0.62, 0.08, t, false);
    }
    drawExtra(sh, id, 0.0, id === 'islet' ? 0.1 : 0.08, 0.0, id === 'gazebo' || id === 'fountain' ? 1.2 : 1.0, t);
  }
  var properties_initialized_extras_kt_160s6d;
  function _init_properties_extras_kt__sgr6ql() {
    if (!properties_initialized_extras_kt_160s6d) {
      properties_initialized_extras_kt_160s6d = true;
      EXTRA_IDS = setOf_0(['mushrooms', 'fireflies', 'fountain', 'gazebo', 'islet', 'rainbow']);
    }
  }
  function FocusSession(id, mood, harvested, seconds) {
    this.id_1 = id;
    this.mood_1 = mood;
    this.harvested_1 = harvested;
    this.seconds_1 = seconds;
  }
  var MoodOption_TOUGH_instance;
  var MoodOption_OKAY_instance;
  var MoodOption_GOOD_instance;
  var MoodOption_ON_FIRE_instance;
  function Companion_12() {
  }
  protoOf(Companion_12).fromIndex_u33i0g_k$ = function (index) {
    var tmp0 = get_entries();
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        // Inline function 'com.example.data.Companion.fromIndex.<anonymous>' call
        if (element.index_1 === index) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$1;
    return tmp0_elvis_lhs == null ? MoodOption_GOOD_getInstance() : tmp0_elvis_lhs;
  };
  var Companion_instance_11;
  function Companion_getInstance_11() {
    return Companion_instance_11;
  }
  function values() {
    return [MoodOption_TOUGH_getInstance(), MoodOption_OKAY_getInstance(), MoodOption_GOOD_getInstance(), MoodOption_ON_FIRE_getInstance()];
  }
  function get_entries() {
    if ($ENTRIES == null)
      $ENTRIES = enumEntries(values());
    return $ENTRIES;
  }
  var MoodOption_entriesInitialized;
  function MoodOption_initEntries() {
    if (MoodOption_entriesInitialized)
      return Unit_instance;
    MoodOption_entriesInitialized = true;
    MoodOption_TOUGH_instance = new MoodOption('TOUGH', 0, 0, '\uD83D\uDE35\u200D\uD83D\uDCAB', 'Tough', get_MoodToughColor());
    MoodOption_OKAY_instance = new MoodOption('OKAY', 1, 1, '\uD83D\uDE42', 'Okay', get_MoodOkayColor());
    MoodOption_GOOD_instance = new MoodOption('GOOD', 2, 2, '\uD83D\uDE0C', 'Good', get_MoodGoodColor());
    MoodOption_ON_FIRE_instance = new MoodOption('ON_FIRE', 3, 3, '\uD83D\uDD25', 'On fire', get_MoodOnFireColor());
  }
  var $ENTRIES;
  function MoodOption(name, ordinal, index, emoji, label, appleColor) {
    Enum.call(this, name, ordinal);
    this.index_1 = index;
    this.emoji_1 = emoji;
    this.label_1 = label;
    this.appleColor_1 = appleColor;
  }
  var CompanionType_BUNNY_instance;
  var CompanionType_CAT_instance;
  var CompanionType_FOX_instance;
  var CompanionType_PANDA_instance;
  var CompanionType_PENGUIN_instance;
  var CompanionType_OWL_instance;
  function Companion_13() {
  }
  protoOf(Companion_13).fromId_5lx791_k$ = function (id) {
    var tmp0 = get_entries_0();
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        // Inline function 'com.example.data.Companion.fromId.<anonymous>' call
        if (element.id_1 === id) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$1;
    return tmp0_elvis_lhs == null ? CompanionType_BUNNY_getInstance() : tmp0_elvis_lhs;
  };
  var Companion_instance_12;
  function Companion_getInstance_12() {
    return Companion_instance_12;
  }
  function values_0() {
    CompanionType_initEntries();
    return [CompanionType_BUNNY_instance, CompanionType_CAT_instance, CompanionType_FOX_instance, CompanionType_PANDA_instance, CompanionType_PENGUIN_instance, CompanionType_OWL_instance];
  }
  function get_entries_0() {
    if ($ENTRIES_0 == null)
      $ENTRIES_0 = enumEntries(values_0());
    return $ENTRIES_0;
  }
  var CompanionType_entriesInitialized;
  function CompanionType_initEntries() {
    if (CompanionType_entriesInitialized)
      return Unit_instance;
    CompanionType_entriesInitialized = true;
    CompanionType_BUNNY_instance = new CompanionType('BUNNY', 0, 'bunny', 'Bunny', 0);
    CompanionType_CAT_instance = new CompanionType('CAT', 1, 'cat', 'Cat', 30);
    CompanionType_FOX_instance = new CompanionType('FOX', 2, 'fox', 'Fox', 60);
    CompanionType_PANDA_instance = new CompanionType('PANDA', 3, 'panda', 'Panda', 90);
    CompanionType_PENGUIN_instance = new CompanionType('PENGUIN', 4, 'penguin', 'Penguin', 120);
    CompanionType_OWL_instance = new CompanionType('OWL', 5, 'owl', 'Owl', 160);
  }
  var $ENTRIES_0;
  function CompanionType(name, ordinal, id, displayName, price) {
    Enum.call(this, name, ordinal);
    this.id_1 = id;
    this.displayName_1 = displayName;
    this.price_1 = price;
  }
  var DecorItem_LANTERN_instance;
  var DecorItem_BENCH_instance;
  var DecorItem_SUNFLOWERS_instance;
  var DecorItem_BLOSSOM_instance;
  var DecorItem_WINDMILL_instance;
  var DecorItem_BALLOON_instance;
  function Companion_14() {
  }
  protoOf(Companion_14).findById_ofp01b_k$ = function (id) {
    var tmp0 = get_entries_1();
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        // Inline function 'com.example.data.Companion.findById.<anonymous>' call
        if (element.id_1 === id) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    return tmp$ret$1;
  };
  var Companion_instance_13;
  function Companion_getInstance_13() {
    return Companion_instance_13;
  }
  function values_1() {
    return [DecorItem_LANTERN_getInstance(), DecorItem_BENCH_getInstance(), DecorItem_SUNFLOWERS_getInstance(), DecorItem_BLOSSOM_getInstance(), DecorItem_WINDMILL_getInstance(), DecorItem_BALLOON_getInstance()];
  }
  function get_entries_1() {
    if ($ENTRIES_1 == null)
      $ENTRIES_1 = enumEntries(values_1());
    return $ENTRIES_1;
  }
  var DecorItem_entriesInitialized;
  function DecorItem_initEntries() {
    if (DecorItem_entriesInitialized)
      return Unit_instance;
    DecorItem_entriesInitialized = true;
    DecorItem_LANTERN_instance = new DecorItem('LANTERN', 0, 'lantern', 'Stone lantern', 10);
    DecorItem_BENCH_instance = new DecorItem('BENCH', 1, 'bench', 'Garden bench', 15);
    DecorItem_SUNFLOWERS_instance = new DecorItem('SUNFLOWERS', 2, 'sunflowers', 'Sunflowers', 18);
    DecorItem_BLOSSOM_instance = new DecorItem('BLOSSOM', 3, 'blossom', 'Cherry blossom tree', 25);
    DecorItem_WINDMILL_instance = new DecorItem('WINDMILL', 4, 'windmill', 'Windmill', 40);
    DecorItem_BALLOON_instance = new DecorItem('BALLOON', 5, 'balloon', 'Hot air balloon', 50);
  }
  var $ENTRIES_1;
  function DecorItem(name, ordinal, id, displayName, price) {
    Enum.call(this, name, ordinal);
    this.id_1 = id;
    this.displayName_1 = displayName;
    this.price_1 = price;
  }
  function MoodOption_TOUGH_getInstance() {
    MoodOption_initEntries();
    return MoodOption_TOUGH_instance;
  }
  function MoodOption_OKAY_getInstance() {
    MoodOption_initEntries();
    return MoodOption_OKAY_instance;
  }
  function MoodOption_GOOD_getInstance() {
    MoodOption_initEntries();
    return MoodOption_GOOD_instance;
  }
  function MoodOption_ON_FIRE_getInstance() {
    MoodOption_initEntries();
    return MoodOption_ON_FIRE_instance;
  }
  function CompanionType_BUNNY_getInstance() {
    CompanionType_initEntries();
    return CompanionType_BUNNY_instance;
  }
  function CompanionType_CAT_getInstance() {
    CompanionType_initEntries();
    return CompanionType_CAT_instance;
  }
  function CompanionType_FOX_getInstance() {
    CompanionType_initEntries();
    return CompanionType_FOX_instance;
  }
  function DecorItem_LANTERN_getInstance() {
    DecorItem_initEntries();
    return DecorItem_LANTERN_instance;
  }
  function DecorItem_BENCH_getInstance() {
    DecorItem_initEntries();
    return DecorItem_BENCH_instance;
  }
  function DecorItem_SUNFLOWERS_getInstance() {
    DecorItem_initEntries();
    return DecorItem_SUNFLOWERS_instance;
  }
  function DecorItem_BLOSSOM_getInstance() {
    DecorItem_initEntries();
    return DecorItem_BLOSSOM_instance;
  }
  function DecorItem_WINDMILL_getInstance() {
    DecorItem_initEntries();
    return DecorItem_WINDMILL_instance;
  }
  function DecorItem_BALLOON_getInstance() {
    DecorItem_initEntries();
    return DecorItem_BALLOON_instance;
  }
  function Companion_15() {
    this.HOUR_OF_DAY_1 = 11;
  }
  protoOf(Companion_15).getInstance_rhh4hh_k$ = function () {
    return new Calendar();
  };
  var Companion_instance_14;
  function Companion_getInstance_14() {
    return Companion_instance_14;
  }
  function Calendar() {
  }
  protoOf(Calendar).get_c1px32_k$ = function (f) {
    var tmp = (new Date()).getHours();
    return (!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE();
  };
  function Matrix() {
  }
  protoOf(Matrix).setIdentityM_4d1nr1_k$ = function (m, o) {
    var inductionVariable = 0;
    if (inductionVariable <= 15)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        m[i] = (i % 5 | 0) === 0 ? 1.0 : 0.0;
      }
       while (inductionVariable <= 15);
  };
  protoOf(Matrix).multiplyMM_ccf4jw_k$ = function (r, a, l, b, q, c) {
    var tmp = 0;
    var tmp_0 = new Float32Array(16);
    while (tmp < 16) {
      var tmp_1 = tmp;
      var s = 0.0;
      var inductionVariable = 0;
      if (inductionVariable <= 3)
        do {
          var k = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          s = s + l[imul(k, 4) + (tmp_1 % 4 | 0) | 0] * q[imul(tmp_1 / 4 | 0, 4) + k | 0];
        }
         while (inductionVariable <= 3);
      tmp_0[tmp_1] = s;
      tmp = tmp + 1 | 0;
    }
    var t = tmp_0;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = t.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_2 = t;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_2, r, 0, 0, endIndex);
  };
  protoOf(Matrix).translateM_ut3c6v_k$ = function (m, o, x, y, z) {
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var _index_0__fvwizt = 12 + i | 0;
        m[_index_0__fvwizt] = m[_index_0__fvwizt] + (m[i] * x + m[4 + i | 0] * y + m[8 + i | 0] * z);
      }
       while (inductionVariable <= 3);
  };
  protoOf(Matrix).scaleM_1j733v_k$ = function (m, o, x, y, z) {
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        m[i] = m[i] * x;
        var _index_0__fvwizt = 4 + i | 0;
        m[_index_0__fvwizt] = m[_index_0__fvwizt] * y;
        var _index_0__fvwizt_0 = 8 + i | 0;
        m[_index_0__fvwizt_0] = m[_index_0__fvwizt_0] * z;
      }
       while (inductionVariable <= 3);
  };
  protoOf(Matrix).rotateM_lgvr26_k$ = function (m, o, a, x, y, z) {
    var r = a * 3.141592653589793 / 180;
    // Inline function 'kotlin.math.cos' call
    var c = Math.cos(r);
    // Inline function 'kotlin.math.sin' call
    var s = Math.sin(r);
    var t = 1 - c;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = m.slice();
    // Inline function 'kotlin.floatArrayOf' call
    var tmp$ret$4 = new Float32Array([x * x * t + c, x * y * t + z * s, x * z * t - y * s, 0.0, x * y * t - z * s, y * y * t + c, y * z * t + x * s, 0.0, x * z * t + y * s, y * z * t - x * s, z * z * t + c, 0.0, 0.0, 0.0, 0.0, 1.0]);
    this.multiplyMM_ccf4jw_k$(m, 0, tmp, 0, tmp$ret$4, 0);
  };
  protoOf(Matrix).perspectiveM_fgtdhb_k$ = function (m, o, fov, asp, n, f) {
    // Inline function 'kotlin.math.tan' call
    var x = fov * 3.141592653589793 / 360;
    var k = 1 / Math.tan(x);
    fill(m, 0.0);
    m[0] = k / asp;
    m[5] = k;
    m[10] = (f + n) / (n - f);
    m[11] = -1.0;
    m[14] = 2 * f * n / (n - f);
  };
  protoOf(Matrix).setLookAtM_kmn00h_k$ = function (m, o, ex, ey, ez, cx, cy, cz, ux, uy, uz) {
    var fx = cx - ex;
    var fy = cy - ey;
    var fz = cz - ez;
    // Inline function 'kotlin.math.sqrt' call
    var x = fx * fx + fy * fy + fz * fz;
    var l = Math.sqrt(x);
    fx = fx / l;
    fy = fy / l;
    fz = fz / l;
    var sx = fy * uz - fz * uy;
    var sy = fz * ux - fx * uz;
    var sz = fx * uy - fy * ux;
    // Inline function 'kotlin.math.sqrt' call
    var x_0 = sx * sx + sy * sy + sz * sz;
    l = Math.sqrt(x_0);
    sx = sx / l;
    sy = sy / l;
    sz = sz / l;
    var a = sy * fz - sz * fy;
    var b = sz * fx - sx * fz;
    var c = sx * fy - sy * fx;
    // Inline function 'kotlin.floatArrayOf' call
    var tmp3 = new Float32Array([sx, a, -fx, 0.0, sy, b, -fy, 0.0, sz, c, -fz, 0.0, 0.0, 0.0, 0.0, 1.0]);
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = tmp3.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = tmp3;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, m, 0, 0, endIndex);
    this.translateM_ut3c6v_k$(m, 0, -ex, -ey, -ez);
  };
  protoOf(Matrix).transposeM_s1tq04_k$ = function (r, a, m, b) {
    var inductionVariable = 0;
    if (inductionVariable <= 15)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        r[i] = m[imul(i % 4 | 0, 4) + (i / 4 | 0) | 0];
      }
       while (inductionVariable <= 15);
  };
  protoOf(Matrix).invertM_lp63wp_k$ = function (r, a, m, b) {
    var tmp = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_0 = fillArrayVal(Array(4), null);
    while (tmp < 4) {
      var tmp_1 = tmp;
      var tmp_2 = 0;
      var tmp_3 = new Float64Array(8);
      while (tmp_2 < 8) {
        var tmp_4 = tmp_2;
        tmp_3[tmp_4] = tmp_4 < 4 ? m[imul(tmp_4, 4) + tmp_1 | 0] : (tmp_4 - 4 | 0) === tmp_1 ? 1.0 : 0.0;
        tmp_2 = tmp_2 + 1 | 0;
      }
      tmp_0[tmp_1] = tmp_3;
      tmp = tmp + 1 | 0;
    }
    var g = tmp_0;
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var c = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp1 = numberRangeToNumber(c, 3);
        var tmp$ret$3;
        $l$block_0: {
          // Inline function 'kotlin.collections.maxByOrNull' call
          var iterator = tmp1.iterator_jk1svi_k$();
          if (!iterator.hasNext_bitz1p_k$()) {
            tmp$ret$3 = null;
            break $l$block_0;
          }
          var maxElem = iterator.next_20eer_k$();
          if (!iterator.hasNext_bitz1p_k$()) {
            tmp$ret$3 = maxElem;
            break $l$block_0;
          }
          // Inline function 'android.opengl.Matrix.invertM.<anonymous>' call
          // Inline function 'kotlin.math.abs' call
          var x = g[maxElem][c];
          var maxValue = Math.abs(x);
          do {
            var e = iterator.next_20eer_k$();
            // Inline function 'android.opengl.Matrix.invertM.<anonymous>' call
            // Inline function 'kotlin.math.abs' call
            var x_0 = g[e][c];
            var v = Math.abs(x_0);
            if (compareTo(maxValue, v) < 0) {
              maxElem = e;
              maxValue = v;
            }
          }
           while (iterator.hasNext_bitz1p_k$());
          tmp$ret$3 = maxElem;
        }
        var p = ensureNotNull(tmp$ret$3);
        // Inline function 'kotlin.math.abs' call
        var x_1 = g[p][c];
        if (Math.abs(x_1) < 1.0E-12)
          return false;
        var t = g[p];
        g[p] = g[c];
        g[c] = t;
        var d = g[c][c];
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 7)
          do {
            var j = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var _array__4zh2yp = g[c];
            _array__4zh2yp[j] = _array__4zh2yp[j] / d;
          }
           while (inductionVariable_0 <= 7);
        var inductionVariable_1 = 0;
        if (inductionVariable_1 <= 3)
          do {
            var i = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            if (!(i === c)) {
              var f = g[i][c];
              var inductionVariable_2 = 0;
              if (inductionVariable_2 <= 7)
                do {
                  var j_0 = inductionVariable_2;
                  inductionVariable_2 = inductionVariable_2 + 1 | 0;
                  var _array__4zh2yp_0 = g[i];
                  _array__4zh2yp_0[j_0] = _array__4zh2yp_0[j_0] - f * g[c][j_0];
                }
                 while (inductionVariable_2 <= 7);
            }
          }
           while (inductionVariable_1 <= 3);
      }
       while (inductionVariable <= 3);
    var inductionVariable_3 = 0;
    if (inductionVariable_3 <= 3)
      do {
        var i_0 = inductionVariable_3;
        inductionVariable_3 = inductionVariable_3 + 1 | 0;
        var inductionVariable_4 = 0;
        if (inductionVariable_4 <= 3)
          do {
            var j_1 = inductionVariable_4;
            inductionVariable_4 = inductionVariable_4 + 1 | 0;
            r[imul(j_1, 4) + i_0 | 0] = g[i_0][j_1 + 4 | 0];
          }
           while (inductionVariable_4 <= 3);
      }
       while (inductionVariable_3 <= 3);
    return true;
  };
  var Matrix_instance;
  function Matrix_getInstance() {
    return Matrix_instance;
  }
  function id($this, x) {
    $this.o_1.add_utx5q5_k$(x);
    return $this.o_1.get_size_woubt6_k$();
  }
  function v($this, i) {
    return i > 0 ? $this.o_1.get_c1px32_k$(i - 1 | 0) : null;
  }
  function bind($this, k, t, data) {
    var b = $this.bufs_1.get(k);
    if (b == null) {
      b = $this.g_1.createBuffer();
      $this.g_1.bindBuffer(t, b);
      $this.g_1.bufferData(t, data, 35044);
      $this.bufs_1.set(k, b);
    }
    $this.g_1.bindBuffer(t, b);
  }
  function GLES20() {
    GLES20_instance = this;
    this.g_1 = null;
    this.o_1 = ArrayList_init_$Create$();
    this.GL_COLOR_BUFFER_BIT_1 = 16384;
    this.GL_DEPTH_BUFFER_BIT_1 = 256;
    this.GL_DEPTH_TEST_1 = 2929;
    this.GL_CULL_FACE_1 = 2884;
    this.GL_BLEND_1 = 3042;
    this.GL_SRC_ALPHA_1 = 770;
    this.GL_ONE_MINUS_SRC_ALPHA_1 = 771;
    this.GL_FLOAT_1 = 5126;
    this.GL_UNSIGNED_SHORT_1 = 5123;
    this.GL_TRIANGLES_1 = 4;
    this.GL_VERTEX_SHADER_1 = 35633;
    this.GL_FRAGMENT_SHADER_1 = 35632;
    this.GL_COMPILE_STATUS_1 = 35713;
    this.GL_LINK_STATUS_1 = 35714;
    this.bufs_1 = new Map();
    this.pos_1 = null;
  }
  protoOf(GLES20).glCreateShader_lnvnqm_k$ = function (t) {
    return id(this, this.g_1.createShader(t));
  };
  protoOf(GLES20).glShaderSource_gibzef_k$ = function (s, c) {
    this.g_1.shaderSource(v(this, s), c);
  };
  protoOf(GLES20).glCompileShader_b7e61h_k$ = function (s) {
    this.g_1.compileShader(v(this, s));
  };
  protoOf(GLES20).glGetShaderiv_q8bs80_k$ = function (s, p, a, i) {
    a[i] = this.g_1.getShaderParameter(v(this, s), p) == true ? 1 : 0;
  };
  protoOf(GLES20).glDeleteShader_il38y5_k$ = function (s) {
    this.g_1.deleteShader(v(this, s));
  };
  protoOf(GLES20).glCreateProgram_5j2y9v_k$ = function () {
    return id(this, this.g_1.createProgram());
  };
  protoOf(GLES20).glAttachShader_jh2mf5_k$ = function (p, s) {
    this.g_1.attachShader(v(this, p), v(this, s));
  };
  protoOf(GLES20).glLinkProgram_k1gowt_k$ = function (p) {
    this.g_1.linkProgram(v(this, p));
  };
  protoOf(GLES20).glGetProgramiv_3jpy4d_k$ = function (p, q, a, i) {
    a[i] = this.g_1.getProgramParameter(v(this, p), q) == true ? 1 : 0;
  };
  protoOf(GLES20).glDeleteProgram_iwh3f8_k$ = function (p) {
    this.g_1.deleteProgram(v(this, p));
  };
  protoOf(GLES20).glUseProgram_3uu8hm_k$ = function (p) {
    this.g_1.useProgram(v(this, p));
  };
  protoOf(GLES20).glGetAttribLocation_byk95e_k$ = function (p, n) {
    var tmp = this.g_1.getAttribLocation(v(this, p), n);
    return (!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE();
  };
  protoOf(GLES20).glGetUniformLocation_rbhj9i_k$ = function (p, n) {
    return id(this, this.g_1.getUniformLocation(v(this, p), n));
  };
  protoOf(GLES20).glClearColor_a82sfp_k$ = function (r, gg, b, a) {
    this.g_1.clearColor(r, gg, b, a);
  };
  protoOf(GLES20).glClear_8kshy8_k$ = function (m) {
    this.g_1.clear(m);
  };
  protoOf(GLES20).glEnable_q3vl8g_k$ = function (c) {
    this.g_1.enable(c);
  };
  protoOf(GLES20).glDisable_ujkf17_k$ = function (c) {
    this.g_1.disable(c);
  };
  protoOf(GLES20).glBlendFunc_riuqo0_k$ = function (a, b) {
    this.g_1.blendFunc(a, b);
  };
  protoOf(GLES20).glDepthMask_n18mjv_k$ = function (d) {
    this.g_1.depthMask(d);
  };
  protoOf(GLES20).glUniform1f_8p51is_k$ = function (l, a) {
    this.g_1.uniform1f(v(this, l), a);
  };
  protoOf(GLES20).glUniform3f_g37r5e_k$ = function (l, a, b, c) {
    this.g_1.uniform3f(v(this, l), a, b, c);
  };
  protoOf(GLES20).glUniformMatrix3fv_p2jn1a_k$ = function (l, n, t, a, i) {
    this.g_1.uniformMatrix3fv(v(this, l), t, a);
  };
  protoOf(GLES20).glUniformMatrix4fv_h206v3_k$ = function (l, n, t, a, i) {
    this.g_1.uniformMatrix4fv(v(this, l), t, a);
  };
  protoOf(GLES20).glEnableVertexAttribArray_2ul0t7_k$ = function (a) {
    this.g_1.enableVertexAttribArray(a);
  };
  protoOf(GLES20).glVertexAttribPointer_bjl7wf_k$ = function (a, n, t, z, stride, b) {
    bind(this, b, 34962, b.d_1);
    this.g_1.vertexAttribPointer(a, n, t, z, stride, imul(b.p_1, 4));
  };
  protoOf(GLES20).glDrawElements_e7l4_k$ = function (m, n, t, b) {
    bind(this, b, 34963, b.d_1);
    this.g_1.drawElements(m, n, t, 0);
  };
  var GLES20_instance;
  function GLES20_getInstance() {
    if (GLES20_instance == null)
      new GLES20();
    return GLES20_instance;
  }
  function Companion_16() {
  }
  protoOf(Companion_16).nativeOrder_spqstz_k$ = function () {
    return new ByteOrder();
  };
  var Companion_instance_15;
  function Companion_getInstance_15() {
    return Companion_instance_15;
  }
  function ByteOrder() {
  }
  function Companion_17() {
  }
  protoOf(Companion_17).allocateDirect_a6806m_k$ = function (n) {
    return new ByteBuffer(n);
  };
  var Companion_instance_16;
  function Companion_getInstance_16() {
    return Companion_instance_16;
  }
  function ByteBuffer(n) {
    this.n_1 = n;
  }
  protoOf(ByteBuffer).order_6jz78_k$ = function (o) {
    return this;
  };
  protoOf(ByteBuffer).asFloatBuffer_mbqwgm_k$ = function () {
    return new FloatBuffer(this.n_1 / 4 | 0);
  };
  protoOf(ByteBuffer).asShortBuffer_nal7pm_k$ = function () {
    return new ShortBuffer(this.n_1 / 2 | 0);
  };
  function FloatBuffer(n) {
    this.d_1 = new Float32Array(n);
    this.p_1 = 0;
  }
  protoOf(FloatBuffer).put_ov77xj_k$ = function (a) {
    // Inline function 'kotlin.collections.copyInto' call
    var destination = this.d_1;
    var endIndex = a.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = a;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, destination, 0, 0, endIndex);
  };
  protoOf(FloatBuffer).position_zan741_k$ = function (i) {
    this.p_1 = i;
  };
  function ShortBuffer(n) {
    this.d_1 = new Int16Array(n);
  }
  protoOf(ShortBuffer).put_7rgds7_k$ = function (a) {
    // Inline function 'kotlin.collections.copyInto' call
    var destination = this.d_1;
    var endIndex = a.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = a;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, destination, 0, 0, endIndex);
  };
  protoOf(ShortBuffer).position_zan741_k$ = function (i) {
  };
  function Color(v) {
    var tmp = this;
    // Inline function 'kotlin.Long.div' call
    tmp.red_1 = v.shr_9fl3wl_k$(16).and_1dc02z_k$(new Long(255, 0)).toFloat_jhbgwv_k$() / 255.0;
    var tmp_0 = this;
    // Inline function 'kotlin.Long.div' call
    tmp_0.green_1 = v.shr_9fl3wl_k$(8).and_1dc02z_k$(new Long(255, 0)).toFloat_jhbgwv_k$() / 255.0;
    var tmp_1 = this;
    // Inline function 'kotlin.Long.div' call
    tmp_1.blue_1 = v.and_1dc02z_k$(new Long(255, 0)).toFloat_jhbgwv_k$() / 255.0;
  }
  //region block: post-declaration
  protoOf(InternalHashMap).containsAllEntries_m9iqdx_k$ = containsAllEntries;
  //endregion
  //region block: init
  Companion_instance = new Companion();
  Unit_instance = new Unit();
  Companion_instance_2 = new Companion_2();
  Companion_instance_3 = new Companion_3();
  Companion_instance_4 = new Companion_4();
  Companion_instance_5 = new Companion_5();
  EmptyIterator_instance = new EmptyIterator();
  Companion_instance_7 = new Companion_7();
  UNINITIALIZED_VALUE_instance = new UNINITIALIZED_VALUE();
  Companion_instance_8 = new Companion_8();
  Mat4_instance = new Mat4();
  Companion_instance_9 = new Companion_9();
  Companion_instance_11 = new Companion_12();
  Companion_instance_12 = new Companion_13();
  Companion_instance_13 = new Companion_14();
  Companion_instance_14 = new Companion_15();
  Matrix_instance = new Matrix();
  Companion_instance_15 = new Companion_16();
  Companion_instance_16 = new Companion_17();
  //endregion
  //region block: exports
  function $jsExportAll$(_) {
    var $com = _.com || (_.com = {});
    var $com$example = $com.example || ($com.example = {});
    var $com$example$threed = $com$example.threed || ($com$example.threed = {});
    $com$example$threed.init = init;
    $com$example$threed.draw = draw;
    $com$example$threed.pick = pick;
    $com$example$threed.pickBasket = pickBasket;
    $com$example$threed.setTree = setTree;
  }
  $jsExportAll$(_);
  //endregion
  return _;
}));
